
from django.contrib import admin
from .models import Product, Customer, Order, OrderItem


# Product Admin
@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'category', 'price', 'stock', 'created_at')
    list_filter = ('category',)
    search_fields = ('name', 'category')
    ordering = ('-created_at',)


# Customer Admin
@admin.register(Customer)
class CustomerAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'email', 'phone', 'created_at')
    search_fields = ('name', 'email')
    ordering = ('-created_at',)


# Display order items inside an order
class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 1


# Order Admin
@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ('id', 'customer', 'total_amount', 'status', 'order_date')
    list_filter = ('status', 'order_date')
    search_fields = ('customer__name', 'customer__email')
    ordering = ('-order_date',)
    inlines = [OrderItemInline]
