import { useState } from 'react';
import { useParams, Link } from 'react-router';
import './ResetPassword.css';
function ResetPassword() {
    const { uid, token } = useParams();
        const [formData, setFormData] = useState({
        password: '',
        confirm_password: ''
    });

    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        };

        const handleSubmit = async (e) => {
        e.preventDefault();

        setError('');
        setMessage('');
        setLoading(true);

        try {
            // Obtain CSRF token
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

            // Send new password to Django
            const response = await fetch(
            `http://localhost:8000/api/dashboard/auth/reset-password/${uid}/${token}/`,
            {
                method: 'POST',
                credentials: 'include',
                headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': csrfToken
                },
                body: JSON.stringify(formData)
            }
            );

            const data = await response.json();

            if (!response.ok) {
            throw new Error(
                Array.isArray(data.error)
                ? data.error.join(' ')
                : data.error || 'Password reset failed.'
            );
            }

            setMessage(data.message);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
        };

    return (
        <div className="reset-password-page">
        <div className="reset-password-card">

            <h2>Reset Password</h2>

            <p>Enter your new password below.</p>

            <form onSubmit={handleSubmit}>
                <div className="reset-password-input">
                    <label htmlFor="password">New Password</label>
                    <input
                    type="password"
                    id="password"
                    name="password"
                    placeholder="Enter new password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    />
                </div>

                <div className="reset-password-input">
                    <label htmlFor="confirm_password">Confirm Password</label>
                    <input
                    type="password"
                    id="confirm_password"
                    name="confirm_password"
                    placeholder="Confirm new password"
                    value={formData.confirm_password}
                    onChange={handleChange}
                    required
                    />
                </div>

                {error && <p className="auth-error">{error}</p>}

                {message && <p className="auth-success">{message}</p>}

                <button type="submit" disabled={loading}>
                    {loading ? 'Resetting...' : 'Reset Password'}
                </button>
                </form>

            <Link to="/auth-signin-basic">
            Back to Sign In
            </Link>

        </div>
        </div>
    );
}

export default ResetPassword;