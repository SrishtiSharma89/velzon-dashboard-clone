
import { useEffect, useState } from 'react';
import { Navigate } from 'react-router';

function ProtectedRoute({ children }) {
  const [authenticated, setAuthenticated] = useState(null);

  useEffect(() => {
    const checkAuthentication = async () => {
      try {
        const response = await fetch(
          'http://localhost:8000/api/dashboard/auth/check/',
          {
            credentials: 'include'
          }
        );

        if (response.ok) {
          const data = await response.json();
          setAuthenticated(data.authenticated);
        } else {
          setAuthenticated(false);
        }
      } catch (error) {
        console.error('Authentication check failed:', error);
        setAuthenticated(false);
      }
    };

    checkAuthentication();
  }, []);

  if (authenticated === null) {
    return <p style={{ textAlign: 'center', marginTop: '100px' }}>
      Checking authentication...
    </p>;
  }

  if (!authenticated) {
    return <Navigate to="/auth-signin-basic" replace />;
  }

  return children;
}

export default ProtectedRoute;
