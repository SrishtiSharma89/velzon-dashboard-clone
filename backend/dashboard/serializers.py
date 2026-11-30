from rest_framework import serializers
from .models import Customer, Product, Order, OrderItem, PageVisit

class ProductSerializer(serializers.ModelSerializer): #serializers.ModelSerializer: Creates a serializer based on an existing Django model.

    class Meta:
        model = Product #Tells Django which model to use.
        fields = '__all__' #Includes all Product fields in the JSON response.

class CustomerSerializer(serializers.ModelSerializer):

    class Meta:
        model = Customer
        fields = '__all__'


class OrderItemSerializer(serializers.ModelSerializer):

    product_name = serializers.CharField(
        source='product.name',
        read_only=True
    )

    class Meta:
        model = OrderItem
        fields = '__all__'

class OrderSerializer(serializers.ModelSerializer):

    customer_name = serializers.CharField(
        source='customer.name',
        read_only=True
    )

    customer_email = serializers.EmailField(
        source='customer.email',
        read_only=True
    )

    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = '__all__'

class PageVisitSerializer(serializers.ModelSerializer):
    class Meta:
        model = PageVisit
        fields = [
            'id',
            'page',
            'referrer',
            'device_type',
            'country',
            'visited_at'
        ]
        read_only_fields = ['id', 'visited_at']