import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import {
  Search,
  Globe,
  Bell,
  ChevronDown,
  User,
  Settings,
  LogOut,
  X,
  Moon,
  Sun
} from 'lucide-react';

import './Navbar.css';

function Navbar({
  searchQuery,
  onSearchChange,
  theme,
  onThemeChange
}) {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [activePanel, setActivePanel] = useState(null);
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const closePanel = () => {
    setActivePanel(null);
    setActiveDropdown(null);
  };

  const handleLogout = () => {
    setActiveDropdown(null);
    navigate('/auth-logout-basic');
  };

  return (
    <header className="navbar">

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

                
        {/* Language Selector */}
        <div className="dropdown-container">
          <button
            type="button"
            className="navbar-icon"
            aria-label="Language"
            title="Select Language"
            onClick={() =>
              setActiveDropdown(
                activeDropdown === 'language' ? null : 'language'
              )
            }
          >
            <Globe size={19} />
          </button>

          {activeDropdown === 'language' && (
            <div className="navbar-dropdown language-dropdown">
              <h4>Choose Language</h4>

              {[
                { code: 'en', name: 'English', flag: 'gb' },
                { code: 'es', name: 'Spanish', flag: 'es' },
                { code: 'de', name: 'German', flag: 'de' },
                { code: 'it', name: 'Italian', flag: 'it' },
                { code: 'ru', name: 'Russian', flag: 'ru' },
              ].map((language) => (
                <button
                  key={language.code}
                  type="button"
                  className="dropdown-item"
                  onClick={() => {
                    i18n.changeLanguage(language.code);
                    setActiveDropdown(null);
                  }}
                >
                  <span className={`fi fi-${language.flag}`}></span>
                  {language.name}
                  {i18n.language === language.code ? ' ✓' : ''}
                </button>
              ))}
            </div>
          )}
        </div>


        <button
          type="button"
          className="navbar-icon"
          aria-label="Toggle theme"
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={() =>
            onThemeChange(theme === 'dark' ? 'light' : 'dark')
          }
        >
          {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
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

                  <div className="theme-setting">
                    <div>
                      <strong>Appearance</strong>
                      <p>Choose your preferred theme</p>
                    </div>

                    <button
                      type="button"
                      className="theme-toggle-button"
                      onClick={() =>
                        onThemeChange(theme === 'dark' ? 'light' : 'dark')
                      }
                    >
                      {theme === 'dark' ? (
                        <>
                          <Sun size={17} />
                          Light Mode
                        </>
                      ) : (
                        <>
                          <Moon size={17} />
                          Dark Mode
                        </>
                      )}
                    </button>
                  </div>

                  <p>Dashboard version: 1.0</p>

                </div>

            )}

          </div>
        </div>
      )}

    </header>
  );
}

export default Navbar;
