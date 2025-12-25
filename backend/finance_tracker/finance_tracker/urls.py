from django.contrib import admin
from django.http import JsonResponse
from django.urls import path, include


def api_root(_request):
    return JsonResponse({
        "message": "Personal Finance Tracker API",
        "endpoints": {
            "auth_token": "/api/auth/token/",
            "auth_refresh": "/api/auth/token/refresh/",
            "categories": "/api/categories/",
            "transactions": "/api/transactions/",
            "transaction_detail": "/api/transactions/<id>/",
            "analytics_monthly_expenses": "/api/analytics/monthly-expenses/",
            "analytics_category_spending": "/api/analytics/category-spending/",
            "analytics_income_vs_expense": "/api/analytics/income-vs-expense/",
            "ai_budget_advice": "/api/ai-budget-advice/",
        }
    })

urlpatterns = [
    path('', api_root, name='api-root'),
    path('admin/', admin.site.urls),
    path('api/', include('expenses.urls')),
]
