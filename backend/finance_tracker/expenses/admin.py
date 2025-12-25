from django.contrib import admin

from .models import Category, Transaction


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('id', 'name')
    search_fields = ('name',)


@admin.register(Transaction)
class TransactionAdmin(admin.ModelAdmin):
    list_display = ('id', 'user', 'amount', 'transaction_type', 'category', 'date', 'is_recurring')
    list_filter = ('transaction_type', 'category', 'is_recurring', 'date')
    search_fields = ('user__username', 'category__name')
    autocomplete_fields = ('category', 'user')
