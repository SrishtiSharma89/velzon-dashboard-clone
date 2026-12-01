import { Link } from 'react-router'; //Link provides navigation without a full browser reload.
import './Logout.css';

function Logout() {
  return (
    <div className="logout-page">

      <div className="logout-content"> 
        <h2>You are Logged Out</h2>

        <p>
          Thank you for using velzon admin template
        </p>

        <Link to="/auth-signin-basic" className="logout-signin-button">
          Sign In
        </Link>
      </div>

      <footer className="logout-footer"> 
        © Velzon. Crafted with by Themesbrand
      </footer>

    </div>
  );
}

export default Logout;
//logout-content holds the logout message and Sign In link.
//logout-footer displays the copyright text.