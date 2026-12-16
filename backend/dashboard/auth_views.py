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
import secrets
from datetime import timedelta
from django.contrib.auth.hashers import make_password, check_password
from django.utils import timezone
from django.conf import settings
from .models import EmailOTP

@require_GET
@ensure_csrf_cookie
def csrf_token(request):
    return JsonResponse({'message': 'CSRF cookie set'})



def generate_and_send_otp(user):
    otp = f"{secrets.randbelow(1000000):06d}"

    otp_record, _ = EmailOTP.objects.get_or_create(
        user=user,
        defaults={
            'otp_hash': make_password(otp),
            'expires_at': timezone.now() + timedelta(minutes=5),
            'attempts': 0,
            'last_sent_at': timezone.now(),
        }
    )

    send_mail(
        subject="Verify Your Velzon Dashboard Account",
        message=(
            f"Hello {user.first_name},\n\n"
            f"Your email verification code is: {otp}\n\n"
            "This code expires in 5 minutes.\n"
            "If you did not request this code, please ignore this email."
        ),
        from_email=settings.DEFAULT_FROM_EMAIL,
        recipient_list=[user.email],
        fail_silently=False,
    )

    otp_record.otp_hash = make_password(otp)
    otp_record.expires_at = timezone.now() + timedelta(minutes=5)
    otp_record.attempts = 0
    otp_record.last_sent_at = timezone.now()
    otp_record.save()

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

        existing_user = User.objects.filter(email__iexact=email).first()

        if existing_user:
            if existing_user.is_active:
                return JsonResponse(
                    {'error': 'An account with this email already exists.'},
                    status=400
                )

            # Remove an old unverified account so signup can restart
            EmailOTP.objects.filter(user=existing_user).delete()
            existing_user.delete()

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
            first_name=name,
            is_active=False
        )

        try:
            generate_and_send_otp(user)

        except Exception as error:

            user.delete()

            return JsonResponse(
                {'error': 'Unable to send verification email. Please try again.'},
                status=500
            )
        return JsonResponse({
            'message': 'Verification code sent to your email.',
            'email': user.email,
            'requires_verification': True
        }, status=201)

    except json.JSONDecodeError:
        return JsonResponse(
            {'error': 'Invalid request data.'},
            status=400
        )

@require_POST
def verify_signup_otp(request):
    try:
        data = json.loads(request.body)

        email = data.get('email', '').strip().lower()
        otp = data.get('otp', '').strip()

        if not email or not otp:
            return JsonResponse(
                {'error': 'Email and verification code are required.'},
                status=400
            )

        if not otp.isdigit() or len(otp) != 6:
            return JsonResponse(
                {'error': 'Please enter a valid 6-digit code.'},
                status=400
            )

        user = User.objects.filter(
            email__iexact=email,
            is_active=False
        ).first()

        if not user:
            return JsonResponse(
                {'error': 'Invalid verification request.'},
                status=400
            )

        try:
            otp_record = EmailOTP.objects.get(user=user)
        except EmailOTP.DoesNotExist:
            return JsonResponse(
                {'error': 'No verification code found. Please sign up again.'},
                status=400
            )

        if timezone.now() > otp_record.expires_at:
            return JsonResponse(
                {'error': 'Verification code expired. Please request a new one.'},
                status=400
            )

        if otp_record.attempts >= 5:
            return JsonResponse(
                {'error': 'Too many incorrect attempts. Please sign up again.'},
                status=429
            )

        if not check_password(otp, otp_record.otp_hash):
            otp_record.attempts += 1
            otp_record.save(update_fields=['attempts'])

            return JsonResponse(
                {'error': 'Incorrect verification code.'},
                status=400
            )

        user.is_active = True
        user.save(update_fields=['is_active'])

        otp_record.delete()

        return JsonResponse({
            'message': 'Email verified successfully. You can now sign in.',
            'verified': True
        }, status=200)

    except json.JSONDecodeError:
        return JsonResponse(
            {'error': 'Invalid request data.'},
            status=400
        )

@require_POST
def resend_signup_otp(request):
    try:
        data = json.loads(request.body)
        email = data.get('email', '').strip().lower()

        if not email:
            return JsonResponse(
                {'error': 'Email is required.'},
                status=400
            )

        user = User.objects.filter(
            email__iexact=email,
            is_active=False
        ).first()

        if not user:
            return JsonResponse(
                {'error': 'Invalid verification request.'},
                status=400
            )

        try:
            otp_record = EmailOTP.objects.get(user=user)
        except EmailOTP.DoesNotExist:
            return JsonResponse(
                {'error': 'No pending verification found. Please sign up again.'},
                status=400
            )

        elapsed = timezone.now() - otp_record.last_sent_at

        if elapsed < timedelta(seconds=60):
            remaining = 60 - int(elapsed.total_seconds())

            return JsonResponse(
                {
                    'error': f'Please wait {remaining} seconds before requesting another code.'
                },
                status=429
            )

        try:
            generate_and_send_otp(user)

        except Exception as error:

            return JsonResponse(
                {'error': 'Unable to send verification email. Please try again later.'},
                status=500
            )

        return JsonResponse(
            {
                'message': 'A new verification code has been sent.',
                'email': user.email
            },
            status=200
        )

    except json.JSONDecodeError:
        return JsonResponse(
            {'error': 'Invalid request data.'},
            status=400
        )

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

        if user is None or not user.is_active:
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