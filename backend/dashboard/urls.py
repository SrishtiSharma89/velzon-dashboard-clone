from django.urls import path
from .views import dashboard_stats, product_list, customer_list, order_list, page_visit_list
from .auth_views import (
    csrf_token,
    signup,
    verify_signup_otp,
    resend_signup_otp,
    signin,
    signout,
    check_auth,
    password_reset_request,
    reset_password
)
urlpatterns = [
    path('stats/', dashboard_stats, name='dashboard_stats'),
    path('products/', product_list, name='product_list'),
    path('customers/', customer_list, name='customer_list'),
    path('orders/', order_list, name='order_list'),
    path('page-visits/', page_visit_list, name='page_visit_list'),
    path('auth/csrf/', csrf_token, name='csrf_token'),
    path('auth/signup/', signup, name='signup'),
    path('auth/verify-signup-otp/', verify_signup_otp, name='verify_signup_otp'),
    path('auth/resend-signup-otp/', resend_signup_otp, name='resend_signup_otp'),
    path('auth/signin/', signin, name='signin'),
    path('auth/signout/', signout, name='signout'),
    path('auth/check/', check_auth, name='check_auth'),
    path('auth/password-reset/',password_reset_request,name='password_reset_request'),
    path('auth/reset-password/<uidb64>/<token>/',reset_password,name='reset_password'),
]
