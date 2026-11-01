from django.shortcuts import render

# Create your views here.
from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(['GET'])
def dashboard_stats(request):
    data = {
        "total_users": 1200,
        "total_orders": 850,
        "total_revenue": 125000,
        "growth": 12.5,
    } 

    return Response(data)