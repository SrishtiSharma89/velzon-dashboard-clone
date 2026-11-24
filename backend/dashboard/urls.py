from django.urls import path
from .views import dashboard_stats, product_list, customer_list, order_list, page_visit_list

urlpatterns = [
    path('stats/', dashboard_stats, name='dashboard_stats'),
    path('products/', product_list, name='product_list'),
    path('customers/', customer_list, name='customer_list'),
    path('orders/', order_list, name='order_list'),
    path('page-visits/', page_visit_list, name='page_visit_list'),
]
