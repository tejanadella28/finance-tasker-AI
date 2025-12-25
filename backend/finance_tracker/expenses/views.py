from collections import defaultdict
from datetime import date

from django.conf import settings
from django.db.models import Sum
from django.db.models.functions import TruncMonth
from django.utils import timezone
from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView
from django.contrib.auth import get_user_model
from django.contrib.auth.hashers import make_password

from .models import Category, Transaction
from .serializers import CategorySerializer, TransactionSerializer

try:
    from groq import Groq
except ImportError:  # pragma: no cover - optional dependency
    Groq = None


class CategoryListCreateView(generics.ListCreateAPIView):
    serializer_class = CategorySerializer
    queryset = Category.objects.all()
    permission_classes = [IsAuthenticated]


class TransactionListCreateView(generics.ListCreateAPIView):
    serializer_class = TransactionSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return (
            Transaction.objects.filter(user=self.request.user)
            .select_related('category')
            .order_by('-date', '-id')
        )

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class TransactionDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = TransactionSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Transaction.objects.filter(user=self.request.user)


class MonthlyExpensesView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        data = (
            Transaction.objects.filter(user=request.user, transaction_type=Transaction.TransactionType.EXPENSE)
            .annotate(month=TruncMonth('date'))
            .values('month')
            .annotate(total=Sum('amount'))
            .order_by('month')
        )
        return Response(list(data))


class CategorySpendingView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        data = (
            Transaction.objects.filter(user=request.user, transaction_type=Transaction.TransactionType.EXPENSE)
            .values('category__name')
            .annotate(total=Sum('amount'))
            .order_by('-total')
        )
        return Response(list(data))


class IncomeExpenseSummaryView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        aggregates = (
            Transaction.objects.filter(user=request.user)
            .values('transaction_type')
            .annotate(total=Sum('amount'))
        )
        summary = {item['transaction_type']: item['total'] for item in aggregates}
        return Response({
            'income': summary.get(Transaction.TransactionType.INCOME, 0),
            'expense': summary.get(Transaction.TransactionType.EXPENSE, 0),
        })


class AIBudgetAdviceView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        today = timezone.now().date()
        start_of_month = date(today.year, today.month, 1)
        expenses = (
            Transaction.objects.filter(
                user=request.user,
                transaction_type=Transaction.TransactionType.EXPENSE,
                date__gte=start_of_month,
            )
            .values('category__name')
            .annotate(total=Sum('amount'))
            .order_by('-total')
        )

        total_spent = sum(item['total'] for item in expenses)
        summary_lines = [f"{item['category__name']}: {item['total']}" for item in expenses]

        def fallback_advice():
            if total_spent <= 0:
                return "No spending recorded this month yet. Try logging expenses to get tailored advice."

            # Pick up to top 2 categories for targeted suggestions
            top_categories = [item['category__name'] for item in expenses[:2] if item['category__name']]
            tips = []
            if top_categories:
                tips.append(
                    f"Set weekly caps for {', '.join(top_categories)} and track against them before swiping your card."
                )
            tips.append("Move a fixed amount to savings right after each paycheck (pay yourself first).")
            tips.append("Review subscriptions this month and cancel or downgrade the least-used ones.")
            tips.append("Plan meals and groceries for the week to avoid impulse food spending.")
            return "\n- " + "\n- ".join(tips[:3])

        # If Groq isn't available or key missing, return a graceful fallback instead of 500/502.
        if Groq is None or not settings.GROQ_API_KEY:
            return Response({
                'month': today.strftime('%Y-%m'),
                'total_spent': total_spent,
                'by_category': list(expenses),
                'advice': fallback_advice(),
                'source': 'fallback',
            })

        client = Groq(api_key=settings.GROQ_API_KEY)
        prompt = (
            "Analyze the user's monthly spending by category and suggest 3 practical ways to save money. "
            "Return short bullet points.\n"
            f"Month-to-date total: {total_spent}.\n"
            "Spending by category:\n" + "\n".join(summary_lines)
        )

        model_name = getattr(settings, 'GROQ_MODEL', 'llama-3.3-70b-versatile')

        try:
            completion = client.chat.completions.create(
                model=model_name,
                messages=[
                    {"role": "system", "content": "You are a concise personal finance coach."},
                    {"role": "user", "content": prompt},
                ],
                max_tokens=200,
                temperature=0.3,
            )
            ai_text = completion.choices[0].message.content.strip()
            source = 'groq'
        except Exception:  # pragma: no cover - relies on external service
            ai_text = fallback_advice()
            source = 'fallback'

        return Response({
            'month': today.strftime('%Y-%m'),
            'total_spent': total_spent,
            'by_category': list(expenses),
            'advice': ai_text,
            'source': source,
            'model': model_name,
        })


class RegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        User = get_user_model()
        username = request.data.get('username')
        password = request.data.get('password')
        if not username or not password:
            return Response({'detail': 'username and password are required'}, status=status.HTTP_400_BAD_REQUEST)
        if User.objects.filter(username=username).exists():
            return Response({'detail': 'username already exists'}, status=status.HTTP_400_BAD_REQUEST)
        user = User.objects.create(username=username, password=make_password(password))
        return Response({'id': user.id, 'username': user.username}, status=status.HTTP_201_CREATED)
