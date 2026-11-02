
import './Navbar.css';

function Navbar() {
  return (
    <header className="navbar">

      {/* Search section */}
      <div className="navbar-search">
        <input
          type="text"
          placeholder="Search..."
        />
      </div>

      {/* Right side */}
      <div className="navbar-right">

        <button className="navbar-icon">
          🌐
        </button>

        <button className="navbar-icon">
          🔔
        </button>

        <div className="navbar-profile">
          <img
            src="https://i.pravatar.cc/40"
            alt="User profile"
          />

          <div>
            <h4>Anna Adame</h4>
            <p>Founder</p>
          </div>
        </div>

      </div>
    </header>
  );
}

export default Navbar;
