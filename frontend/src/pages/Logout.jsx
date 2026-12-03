import { Link } from 'react-router'; //Link provides navigation without a full browser reload.
import './Logout.css';
import AuthLayout from '../components/AuthLayout';
import { LogOut } from 'lucide-react';

function Logout() {
  return (
    <AuthLayout>

      <div className="logout-content">
        <div className="logout-icon">
          <LogOut size={32} />
        </div>

        <h2>You are Logged Out</h2>

        <p>
          Thank you for using Velzon admin template.
          We hope to see you again soon!
        </p>

        <Link to="/auth-signin-basic" className="logout-signin-button">
          Sign In
        </Link>
      </div>

    </AuthLayout>
  );
}

export default Logout;
//logout-content holds the logout message and Sign In link.
//logout-footer displays the copyright text.