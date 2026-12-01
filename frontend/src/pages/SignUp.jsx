import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import './SignUp.css';

function SignUp() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirm_password: ''
    });

    const [error, setError] = useState('');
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
        setLoading(true);

        try {
            // First, obtain the CSRF cookie from Django
            await fetch('http://localhost:8000/api/dashboard/auth/csrf/', {
            credentials: 'include'
            });

            // Read the CSRF token from the browser cookie
            const csrfToken = document.cookie
            .split('; ')
            .find((row) => row.startsWith('csrftoken='))
            ?.split('=')[1];

            if (!csrfToken) {
            throw new Error('Could not obtain CSRF token. Please try again.');
            }

            // Send registration information to Django
            const response = await fetch(
            'http://localhost:8000/api/dashboard/auth/signup/',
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
                : data.error || 'Registration failed.'
            );
            }

            // Registration successful
            navigate('/auth-signin-basic');

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
        };

  return (
    <div className="signup-page">

      <div className="signup-content">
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

            {error && (
            <p className="auth-error">{error}</p>
            )}

          <button
                type="submit"
                className="signup-button"
                disabled={loading}
                >
                {loading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>

        <p className="signup-signin-link">
          Already have an account?{' '}
          <Link to="/auth-signin-basic">Sign In</Link>
        </p>
      </div>

      <footer className="signup-footer">
        © Velzon. Crafted with by Themesbrand
      </footer>

    </div>
  );
}

export default SignUp;
