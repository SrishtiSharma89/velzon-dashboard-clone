import { useState } from 'react';
import { Link } from 'react-router';
import './ForgotPassword.css';
function ForgotPassword() {

    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage('');
        setError('');
        setLoading(true);

        try {
            // Get CSRF token
            await fetch(
            'http://localhost:8000/api/dashboard/auth/csrf/',
            { credentials: 'include' }
            );

            const csrfToken = document.cookie
            .split('; ')
            .find((row) => row.startsWith('csrftoken='))
            ?.split('=')[1];

            if (!csrfToken) {
            throw new Error('Could not obtain CSRF token. Please try again.');
            }

            // Send email to Django
            const response = await fetch(
            'http://localhost:8000/api/dashboard/auth/password-reset/',
            {
                method: 'POST',
                credentials: 'include',
                headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': csrfToken
                },
                body: JSON.stringify({ email })
            }
            );

            const data = await response.json();

            if (!response.ok) {
            throw new Error(data.error || 'Something went wrong.');
            }

            setMessage(data.message);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
        };

  return (
    <div className="forgot-password-page">
      <div className="forgot-password-card">

        <h2>Forgot Password?</h2>

        <p>
          Enter your email and we'll send you instructions
          to reset your password.
        </p>

        <form onSubmit={handleSubmit}>
            <div className="forgot-password-input">
                <label htmlFor="email">Email</label>

                <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                />
            </div>

            {error && <p className="auth-error">{error}</p>}

            {message && <p className="auth-success">{message}</p>}

            <button type="submit" disabled={loading}>
                {loading ? 'Sending...' : 'Send Reset Link'}
            </button>
            </form>

        <Link to="/auth-signin-basic" className="back-to-signin">
          Back to Sign In
        </Link>

      </div>
    </div>
  );
}

export default ForgotPassword;