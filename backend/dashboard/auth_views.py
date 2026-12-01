
import json

from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.http import JsonResponse
from django.views.decorators.csrf import ensure_csrf_cookie
from django.views.decorators.http import require_GET, require_POST


@require_GET
@ensure_csrf_cookie
def csrf_token(request):
    return JsonResponse({'message': 'CSRF cookie set'})


@require_POST
def signup(request):
    try:
        data = json.loads(request.body)

        name = data.get('name', '').strip()
        email = data.get('email', '').strip().lower()
        password = data.get('password', '')
        confirm_password = data.get('confirm_password', '')

        if not name or not email or not password:
            return JsonResponse(
                {'error': 'All fields are required.'},
                status=400
            )

        if password != confirm_password:
            return JsonResponse(
                {'error': 'Passwords do not match.'},
                status=400
            )

        if User.objects.filter(email__iexact=email).exists():
            return JsonResponse(
                {'error': 'An account with this email already exists.'},
                status=400
            )

        try:
            validate_password(password)
        except ValidationError as error:
            return JsonResponse(
                {'error': list(error.messages)},
                status=400
            )

        user = User.objects.create_user(
            username=email,
            email=email,
            password=password,
            first_name=name
        )

        return JsonResponse({
            'message': 'Account created successfully.',
            'user': {
                'name': user.first_name,
                'email': user.email
            }
        }, status=201)

    except json.JSONDecodeError:
        return JsonResponse({'error': 'Invalid request data.'}, status=400)


@require_POST
def signin(request):
    try:
        data = json.loads(request.body)

        email = data.get('email', '').strip().lower()
        password = data.get('password', '')

        user = authenticate(
            request,
            username=email,
            password=password
        )

        if user is None:
            return JsonResponse(
                {'error': 'Invalid email or password.'},
                status=401
            )

        login(request, user)

        remember_me = data.get('remember_me', False)

        if remember_me:
            request.session.set_expiry(60 * 60 * 24 * 14)
        else:
            request.session.set_expiry(0)

        return JsonResponse({
            'message': 'Signed in successfully.',
            'user': {
                'name': user.first_name,
                'email': user.email
            }
        })

    except json.JSONDecodeError:
        return JsonResponse({'error': 'Invalid request data.'}, status=400)


@require_POST
def signout(request):
    logout(request)
    return JsonResponse({'message': 'Signed out successfully.'})


@require_GET
def check_auth(request):
    if request.user.is_authenticated:
        return JsonResponse({
            'authenticated': True,
            'user': {
                'name': request.user.first_name,
                'email': request.user.email
            }
        })

    return JsonResponse({
        'authenticated': False
    }, status=401)

