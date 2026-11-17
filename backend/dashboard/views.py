from django.shortcuts import render

# Create your views here.
from django.db.models import Sum
from django.utils import timezone
from datetime import timedelta
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Order, Product, Customer
from .serializers import ProductSerializer, CustomerSerializer, OrderSerializer, OrderItemSerializer


@api_view(['GET'])
def dashboard_stats(request):

    # Total customers and orders
    total_users = Customer.objects.count()
    total_orders = Order.objects.count()

    # Total revenue from Paid orders
    total_revenue = Order.objects.filter(
        status='Paid'
    ).aggregate(
        total=Sum('total_amount')
    )['total'] or 0

    # Calculate current and previous month
    today = timezone.localdate()

    first_day_current_month = today.replace(day=1)
    previous_month = first_day_current_month - timedelta(days=1)

    current_month_revenue = Order.objects.filter(
        status='Paid',
        order_date__year=today.year,
        order_date__month=today.month
    ).aggregate(
        total=Sum('total_amount')
    )['total'] or 0

    previous_month_revenue = Order.objects.filter(
        status='Paid',
        order_date__year=previous_month.year,
        order_date__month=previous_month.month
    ).aggregate(
        total=Sum('total_amount')
    )['total'] or 0

    # Calculate revenue growth
    if previous_month_revenue > 0:
        growth = (
            (current_month_revenue - previous_month_revenue)
            / previous_month_revenue
        ) * 100
    else:
        growth = 0

    data = {
        "total_users": total_users,
        "total_orders": total_orders,
        "total_revenue": float(total_revenue),
        "growth": round(float(growth), 2),
    }

    return Response(data)


@api_view(['GET'])
def product_list(request):

    products = Product.objects.all()

    serializer = ProductSerializer(products, many=True)

    return Response(serializer.data)

@api_view(['GET'])
def customer_list(request):

    customers = Customer.objects.prefetch_related('orders')

    serializer = CustomerSerializer(customers, many=True)

    return Response(serializer.data)

@api_view(['GET'])
def order_list(request):

    orders = Order.objects.select_related(
        'customer'
    ).prefetch_related(
        'items__product'
    )

    serializer = OrderSerializer(orders, many=True)

    return Response(serializer.data)