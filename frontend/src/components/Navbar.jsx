
import { useState } from 'react';

import {
  Menu,
  Search,
  Globe,
  Bell,
  ChevronDown,
  User,
  Settings,
  LogOut
} from 'lucide-react';

import './Navbar.css';

function Navbar({ onMenuClick }) {
  const [activeDropdown, setActiveDropdown] = useState(null);

  return (
    <header className="navbar">

      <button
        className="mobile-menu-button"
        onClick={onMenuClick}
        aria-label="Toggle sidebar"
      >
        <Menu size={22} />
      </button>

      <div className="navbar-search">
        <Search size={18} />
        <input type="text" placeholder="Search..." />
      </div>

      <div className="navbar-right">

        <button className="navbar-icon">
          <Globe size={19} />
        </button>

        {/* Notifications */}
        <div className="dropdown-container">
          <button
            className="navbar-icon notification-button"
            onClick={() =>
              setActiveDropdown(
                activeDropdown === 'notifications'
                  ? null
                  : 'notifications'
              )
            }
          >
            <Bell size={19} />
            <span className="notification-dot"></span>
          </button>

          {activeDropdown === 'notifications' && (
            <div className="navbar-dropdown">
              <h4>Notifications</h4>
              <p>You have 3 new notifications.</p>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="dropdown-container">
          <button
            className="navbar-profile"
            onClick={() =>
              setActiveDropdown(
                activeDropdown === 'profile'
                  ? null
                  : 'profile'
              )
            }
          >
            <img
              src="https://i.pravatar.cc/40"
              alt="User profile"
            />

            <div>
              <h4>Anna Adame</h4>
              <p>Founder</p>
            </div>

            <ChevronDown size={15} />
          </button>

          {activeDropdown === 'profile' && (
            <div className="navbar-dropdown profile-dropdown">
              <p><User size={16} /> My Account</p>
              <p><Settings size={16} /> Settings</p>
              <p><LogOut size={16} /> Logout</p>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}

export default Navbar;
