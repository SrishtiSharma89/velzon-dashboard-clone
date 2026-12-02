
import json
from django.contrib.auth.forms import PasswordResetForm
from django.contrib.auth.tokens import default_token_generator
from django.utils.http import urlsafe_base64_encode
from django.utils.encoding import force_bytes
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.http import JsonResponse
from django.views.decorators.csrf import ensure_csrf_cookie
from django.views.decorators.http import require_GET, require_POST
from django.contrib.auth import get_user_model
from django.utils.http import urlsafe_base64_decode
from django.core.mail import send_mail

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

@require_POST
def password_reset_request(request):
    data = json.loads(request.body)

    email = data.get('email', '').strip().lower()

    if not email:
        return JsonResponse(
            {'error': 'Email is required.'},
            status=400
        )

    form = PasswordResetForm({'email': email})

    if form.is_valid():
        users = form.get_users(email)

        for user in users:
            uid = urlsafe_base64_encode(force_bytes(user.pk))

            token = default_token_generator.make_token(user)

            reset_link = (
                f'http://localhost:5173/auth-reset-password-basic/'
                f'{uid}/{token}/'
            )

            send_mail(
                subject='Velzon - Password Reset Request',
                message=(
                    f'Hello {user.username},\n\n'
                    'We received a request to reset your password.\n\n'
                    f'Click the link below to reset your password:\n{reset_link}\n\n'
                    'If you did not request this, you can ignore this email.\n\n'
                    'Thank you,\nVelzon Team'
                ),
                from_email=None,
                recipient_list=[email],
                fail_silently=False,
            )

    return JsonResponse({
        'message': 'If an account with that email exists, '
                   'password reset instructions will be provided.'
    })

@require_POST
def reset_password(request, uidb64, token):
    try:
        uid = urlsafe_base64_decode(uidb64).decode()
        user = get_user_model().objects.get(pk=uid)
    except (TypeError, ValueError, OverflowError, get_user_model().DoesNotExist):
        return JsonResponse(
            {'error': 'Invalid password reset link.'},
            status=400
        )

    if not default_token_generator.check_token(user, token):
        return JsonResponse(
            {'error': 'This password reset link is invalid or expired.'},
            status=400
        )

    try:
        data = json.loads(request.body)
    except json.JSONDecodeError:
        return JsonResponse(
            {'error': 'Invalid request data.'},
            status=400
        )

    password = data.get('password', '')
    confirm_password = data.get('confirm_password', '')

    if not password or not confirm_password:
        return JsonResponse(
            {'error': 'Both password fields are required.'},
            status=400
        )

    if password != confirm_password:
        return JsonResponse(
            {'error': 'Passwords do not match.'},
            status=400
        )

    try:
        validate_password(password, user)
    except ValidationError as error:
        return JsonResponse(
            {'error': list(error.messages)},
            status=400
        )

    user.set_password(password)
    user.save()

    return JsonResponse({
        'message': 'Your password has been reset successfully.'
    })