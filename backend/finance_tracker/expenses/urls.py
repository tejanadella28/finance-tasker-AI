from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from .views import (
    CategoryListCreateView,
    TransactionListCreateView,
    TransactionDetailView,
    MonthlyExpensesView,
    CategorySpendingView,
    IncomeExpenseSummaryView,
    AIBudgetAdviceView,
    RegisterView,
)

urlpatterns = [
    path('auth/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('auth/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('auth/register/', RegisterView.as_view(), name='register'),

    path('categories/', CategoryListCreateView.as_view(), name='categories'),

    path('transactions/', TransactionListCreateView.as_view(), name='transaction-list-create'),
    path('transactions/<int:pk>/', TransactionDetailView.as_view(), name='transaction-detail'),

    path('analytics/monthly-expenses/', MonthlyExpensesView.as_view(), name='monthly-expenses'),
    path('analytics/category-spending/', CategorySpendingView.as_view(), name='category-spending'),
    path('analytics/income-vs-expense/', IncomeExpenseSummaryView.as_view(), name='income-expense-summary'),

    path('ai-budget-advice/', AIBudgetAdviceView.as_view(), name='ai-budget-advice'),
]
