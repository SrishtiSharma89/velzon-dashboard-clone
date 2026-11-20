
import { useState } from 'react';

import {
  Menu,
  Search,
  Globe,
  Bell,
  ChevronDown,
  User,
  Settings,
  LogOut,
  X
} from 'lucide-react';

import './Navbar.css';

function Navbar({ onMenuClick, searchQuery, onSearchChange }) {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [activePanel, setActivePanel] = useState(null);

  const closePanel = () => {
    setActivePanel(null);
    setActiveDropdown(null);
  };

  const handleLogout = () => {
    alert('Dashboard logout is not available because login authentication has not been implemented yet.');
    setActiveDropdown(null);
  };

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
        <input
          type="text"
          placeholder="Search orders..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="navbar-right">

        <button className="navbar-icon" aria-label="Language">
          <Globe size={19} />
        </button>

        {/* Notifications */}
        <div className="dropdown-container">
          <button
            className="navbar-icon notification-button"
            aria-label="Notifications"
            onClick={() =>
              setActiveDropdown(
                activeDropdown === 'notifications' ? null : 'notifications'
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
                activeDropdown === 'profile' ? null : 'profile'
              )
            }
          >
            <img
              src="https://i.pravatar.cc/40"
              alt="User profile"
            />

            <div>
              <h4>SRISHTI SHARMA</h4>
              <p>Founder</p>
            </div>

            <ChevronDown size={15} />
          </button>

          {activeDropdown === 'profile' && (
            <div className="navbar-dropdown profile-dropdown">

              <button
                className="dropdown-item"
                onClick={() => {
                  setActivePanel('account');
                  setActiveDropdown(null);
                }}
              >
                <User size={16} />
                My Account
              </button>

              <button
                className="dropdown-item"
                onClick={() => {
                  setActivePanel('settings');
                  setActiveDropdown(null);
                }}
              >
                <Settings size={16} />
                Settings
              </button>

              <button
                className="dropdown-item"
                onClick={handleLogout}
              >
                <LogOut size={16} />
                Logout
              </button>

            </div>
          )}
        </div>

      </div>

      {/* Account and Settings Panels */}
      {activePanel && (
        <div className="profile-panel-overlay" onClick={closePanel}>
          <div
            className="profile-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="profile-panel-header">
              <h3>
                {activePanel === 'account' ? 'My Account' : 'Settings'}
              </h3>

              <button onClick={closePanel} aria-label="Close panel">
                <X size={20} />
              </button>
            </div>

            {activePanel === 'account' ? (
              <div className="profile-panel-content">
                <img
                  src="https://i.pravatar.cc/80"
                  alt="Profile"
                />
                <h3>SRISHTI SHARMA</h3>
                <p>Founder</p>
                <p>Dashboard Administrator</p>
              </div>
            ) : (
              <div className="profile-panel-content settings-content">
                <p><strong>Dashboard Settings</strong></p>
                <p>Appearance: Default</p>
                <p>Dashboard version: 1.0</p>
                <p>More settings can be added later.</p>
              </div>
            )}

          </div>
        </div>
      )}

    </header>
  );
}

export default Navbar;
