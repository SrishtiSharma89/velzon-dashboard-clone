
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import './SignUp.css';
import AuthLayout from '../components/AuthLayout';

const API_URL = 'http://localhost:8000/api/dashboard/auth/';

function SignUp() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirm_password: ''
    });

    const [otp, setOtp] = useState('');
    const [verificationStep, setVerificationStep] = useState(false);
    const [resendTimer, setResendTimer] = useState(60);

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    // Resend countdown
    useEffect(() => {
        if (!verificationStep || resendTimer <= 0) return;

        const timer = setInterval(() => {
            setResendTimer((previous) => previous - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [verificationStep, resendTimer]);

    const getCsrfToken = async () => {
        await fetch(`${API_URL}csrf/`, {
            credentials: 'include'
        });

        return document.cookie
            .split('; ')
            .find((row) => row.startsWith('csrftoken='))
            ?.split('=')[1];
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Step 1: Create account and send OTP
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError('');
        setSuccess('');
        setLoading(true);

        try {
            const csrfToken = await getCsrfToken();

            if (!csrfToken) {
                throw new Error('Could not obtain CSRF token. Please try again.');
            }

            const response = await fetch(`${API_URL}signup/`, {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRFToken': csrfToken
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    Array.isArray(data.error)
                        ? data.error.join(' ')
                        : data.error || 'Registration failed.'
                );
            }

            setVerificationStep(true);
            setResendTimer(60);
            setSuccess('A verification code has been sent to your email.');

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    // Step 2: Verify OTP
    const handleVerifyOTP = async (e) => {
        e.preventDefault();

        setError('');
        setSuccess('');
        setLoading(true);

        try {
            const csrfToken = await getCsrfToken();

            if (!csrfToken) {
                throw new Error('Could not obtain CSRF token. Please try again.');
            }

            const response = await fetch(`${API_URL}verify-signup-otp/`, {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRFToken': csrfToken
                },
                body: JSON.stringify({
                    email: formData.email,
                    otp
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'OTP verification failed.');
            }

            setSuccess('Email verified successfully! Redirecting to sign in...');

            setTimeout(() => {
                navigate('/auth-signin-basic');
            }, 1500);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    // Resend OTP
    const handleResendOTP = async () => {
        setError('');
        setSuccess('');
        setLoading(true);

        try {
            const csrfToken = await getCsrfToken();

            if (!csrfToken) {
                throw new Error('Could not obtain CSRF token. Please try again.');
            }

            const response = await fetch(`${API_URL}resend-signup-otp/`, {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRFToken': csrfToken
                },
                body: JSON.stringify({
                    email: formData.email
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Could not resend verification code.');
            }

            setOtp('');
            setResendTimer(60);
            setSuccess('A new verification code has been sent.');

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout>
            <div className="signup-content">

                {!verificationStep ? (
                    <>
                        <h2>Create New Account</h2>
                        <p>Get your free Velzon account now.</p>

                        <form onSubmit={handleSubmit}>
                            <div className="signup-form-group">
                                <label htmlFor="name">Full Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    placeholder="Enter your name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="signup-form-group">
                                <label htmlFor="signup-email">Email</label>
                                <input
                                    type="email"
                                    id="signup-email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="signup-form-group">
                                <label htmlFor="signup-password">Password</label>
                                <input
                                    type="password"
                                    id="signup-password"
                                    name="password"
                                    placeholder="Enter your password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="signup-form-group">
                                <label htmlFor="confirm-password">Confirm Password</label>
                                <input
                                    type="password"
                                    id="confirm-password"
                                    name="confirm_password"
                                    placeholder="Confirm your password"
                                    value={formData.confirm_password}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {error && <p className="auth-error">{error}</p>}

                            <button
                                type="submit"
                                className="signup-button"
                                disabled={loading}
                            >
                                {loading ? 'Creating Account...' : 'Sign Up'}
                            </button>
                        </form>
                    </>
                ) : (
                    <>
                        <h2>Verify Your Email</h2>

                        <p>
                            We've sent a 6-digit verification code to
                            <strong> {formData.email}</strong>.
                        </p>

                        <form onSubmit={handleVerifyOTP}>
                            <div className="signup-form-group">
                                <label htmlFor="signup-otp">Verification Code</label>

                                <input
                                    type="text"
                                    id="signup-otp"
                                    className="otp-input"
                                    placeholder="Enter 6-digit OTP"
                                    value={otp}
                                    onChange={(e) =>
                                        setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))
                                    }
                                    inputMode="numeric"
                                    autoComplete="one-time-code"
                                    maxLength={6}
                                    required
                                />
                            </div>

                            {error && <p className="auth-error">{error}</p>}
                            {success && <p className="auth-success">{success}</p>}

                            <button
                                type="submit"
                                className="signup-button"
                                disabled={loading || otp.length !== 6}
                            >
                                {loading ? 'Verifying...' : 'Verify Email'}
                            </button>
                        </form>

                        <p className="signup-resend">
                            Didn't receive the code?{' '}

                            {resendTimer > 0 ? (
                                <span>
                                    Resend in {resendTimer}s
                                </span>
                            ) : (
                                <button
                                    type="button"
                                    onClick={handleResendOTP}
                                    disabled={loading}
                                >
                                    Resend OTP
                                </button>
                            )}
                        </p>
                    </>
                )}

                <p className="signup-signin-link">
                    Already have an account?{' '}
                    <Link to="/auth-signin-basic">Sign In</Link>
                </p>

            </div>
        </AuthLayout>
    );
}

export default SignUp;
