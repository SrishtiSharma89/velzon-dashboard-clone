from django.shortcuts import render

# Create your views here.
import json
from urllib.request import urlopen
from urllib.error import URLError
from django.db.models import Sum, When
from django.utils import timezone
from datetime import timedelta
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from .models import Order, Product, Customer, OrderItem, PageVisit
from .serializers import ProductSerializer, CustomerSerializer, OrderSerializer, OrderItemSerializer, PageVisitSerializer


@api_view(['GET'])
@permission_classes([IsAuthenticated])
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

    # Page visit statistics
    total_visits = PageVisit.objects.count()

    today_visits = PageVisit.objects.filter(
        visited_at__date=today
    ).count()

    monthly_visits = PageVisit.objects.filter(
        visited_at__year=today.year,
        visited_at__month=today.month
    ).count()

    
    data = {
        "total_users": total_users,
        "total_orders": total_orders,
        "total_revenue": float(total_revenue),
        "growth": round(float(growth), 2),
        "total_visits": total_visits,
        "today_visits": today_visits,
        "monthly_visits": monthly_visits,
    }

    return Response(data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def product_list(request):

    products = Product.objects.all()

    serializer = ProductSerializer(products, many=True)

    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def customer_list(request):

    customers = Customer.objects.prefetch_related('orders')

    serializer = CustomerSerializer(customers, many=True)

    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def order_list(request):

    orders = Order.objects.select_related(
        'customer'
    ).prefetch_related(
        'items__product'
    )

    serializer = OrderSerializer(orders, many=True)

    return Response(serializer.data)

def get_visitor_country(request):
    ip_address = request.META.get('REMOTE_ADDR')

    # Localhost cannot be geolocated
    if not ip_address or ip_address in ['127.0.0.1', '::1']:
        return 'Unknown'

    try:
        url = f'https://ipapi.co/{ip_address}/json/'

        with urlopen(url, timeout=3) as response:
            data = json.loads(response.read().decode('utf-8'))

        return data.get('country_name') or 'Unknown'

    except (URLError, TimeoutError, ValueError):
        return 'Unknown'
    
@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def page_visit_list(request):

    # Save a new page visit
    if request.method == 'POST':
        serializer = PageVisitSerializer(data=request.data) #request.data receives the information sent by React. PageVisitSerializer validates that information.

        if serializer.is_valid():
            serializer.save(
                country=get_visitor_country(request)
            )

            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    # Retrieve all page visits
    visits = PageVisit.objects.all().order_by('-visited_at')
    serializer = PageVisitSerializer(visits, many=True)

    return Response(serializer.data)

# When React sends POST:
# 1. request.data receives the information sent by React.
# 2. PageVisitSerializer validates that information.
# 3. serializer.save() creates a new database record.
# 4. Django returns the saved record with status 201 Created.
# When someone sends GET:
# 1. Django retrieves all PageVisit records.
# 2. order_by('-visited_at') puts the newest visits first.
# 3. many=True tells the serializer that we're converting multiple records.
# 4. Django returns the records as JSON.