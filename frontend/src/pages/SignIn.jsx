import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import './SignIn.css';

function SignIn() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember_me: false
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
            // Obtain CSRF cookie
            await fetch('http://localhost:8000/api/dashboard/auth/csrf/', {
            credentials: 'include'
            });

            // Read CSRF token
            const csrfToken = document.cookie
            .split('; ')
            .find((row) => row.startsWith('csrftoken='))
            ?.split('=')[1];

            if (!csrfToken) {
            throw new Error('Could not obtain CSRF token. Please try again.');
            }

            // Send login credentials to Django
            const response = await fetch(
            'http://localhost:8000/api/dashboard/auth/signin/',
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
            throw new Error(data.error || 'Sign in failed.');
            }

            // Login successful
            navigate('/');

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

  return (
    <div className="signin-page">

      <div className="signin-content">
        <h2>Welcome Back!</h2>

        <p>Sign in to continue to Velzon.</p>

        <form onSubmit={handleSubmit}>
          <div className="signin-form-group">
            <label htmlFor="email">Email</label>
            <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
            />
          </div>

          <div className="signin-form-group">
            <label htmlFor="password">Password</label>
            <input
                type="password"
                id="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
            />
          </div>

          <div className="signin-options">
            <label>
              <input
                type="checkbox"
                name="remember_me"
                checked={formData.remember_me}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    remember_me: e.target.checked
                  })
                }
              />
              Remember me
            </label>

            <Link to="/auth-pass-reset-basic">
              Forgot password?
            </Link>
          </div>

          {error && (
            <p className="auth-error">{error}</p>
           )}

          <button
            type="submit"
            className="signin-button"
            disabled={loading}
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <p className="signin-signup-link">
          Don't have an account?{' '}
          <Link to="/auth-signup-basic">Sign Up</Link>
        </p>
      </div>

      <footer className="signin-footer">
        © Velzon. Crafted with by Themesbrand
      </footer>

    </div>
  );
}

export default SignIn;
