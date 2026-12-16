import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import {
  Search,
  Menu,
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
  onThemeChange,
  onToggleSidebar
}) {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [activePanel, setActivePanel] = useState(null);
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  useEffect(() => {
  const handleClickOutside = (event) => {
    if (!event.target.closest('.dropdown-container')) {
      setActiveDropdown(null);
    }
  };

  document.addEventListener('mousedown', handleClickOutside);

  return () => {
    document.removeEventListener('mousedown', handleClickOutside);
  };
}, []);

  const closePanel = () => {
    setActivePanel(null);
    setActiveDropdown(null);
  };

  const handleLogout = async () => {
    setActiveDropdown(null);

    try {
      const csrfResponse = await fetch(
        'http://localhost:8000/api/dashboard/auth/csrf/',
        { credentials: 'include' }
      );

      if (!csrfResponse.ok) {
        throw new Error('Could not prepare logout request.');
      }

      const csrfToken = document.cookie
        .split('; ')
        .find((row) => row.startsWith('csrftoken='))
        ?.split('=')[1];

      if (!csrfToken) {
        throw new Error('CSRF token not found.');
      }

      const response = await fetch(
        'http://localhost:8000/api/dashboard/auth/signout/',
        {
          method: 'POST',
          credentials: 'include',
          headers: {
            'X-CSRFToken': csrfToken
          }
        }
      );

      if (!response.ok) {
        throw new Error('Logout failed.');
      }

      navigate('/auth-logout-basic');

    } catch (error) {
      console.error('Logout error:', error);
      alert(error.message);
    }
  };

  return (
    <header className="navbar">
      <button
        type="button"
        className="mobile-menu-button"
        aria-label="Open sidebar"
        onClick={onToggleSidebar}
      >
        <Menu size={22} />
      </button>
      <div className="navbar-search">
        <Search size={18} />
        <input
          type="text"
          placeholder={t('search')}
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
              <h4>{t('chooseLanguage')}</h4>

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
            aria-label={`${t('notifications')}: 3`}
            onClick={() =>
              setActiveDropdown(
                activeDropdown === 'notifications' ? null : 'notifications'
              )
            }
          >
            <Bell size={19} />
            <span className="notification-count">3</span>
          </button>

          {activeDropdown === 'notifications' && (
            <div className="navbar-dropdown">
              <h4>{t('notifications')}</h4>
              <p>{t('new_notifications')}</p>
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
              src="https://i.pravatar.cc/40?img=47"
              alt="User profile"
            />

            <div>
              <h4>SRISHTI SHARMA</h4>
              <p>	{t('founder')}</p>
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
                {t('myAccount')}
              </button>

              <button
                className="dropdown-item"
                onClick={() => {
                  setActivePanel('settings');
                  setActiveDropdown(null);
                }}
              >
                <Settings size={16} />
                {t('settings')}
              </button>

              <button
                className="dropdown-item"
                onClick={handleLogout}
              >
                <LogOut size={16} />
                {t('logout')}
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
                {activePanel === 'account' ? t('myAccount') : t('settings')}
              </h3>

              <button onClick={closePanel} aria-label="Close panel">
                <X size={20} />
              </button>
            </div>

            {activePanel === 'account' ? (
              <div className="profile-panel-content">
                <img
                  src="https://i.pravatar.cc/40?img=47"
                  alt="profile"
                />
                <h3>SRISHTI SHARMA</h3>
                <p>{t('founder')}</p>
                <p>{t('dashboardAdministrator')}</p>
              </div>
            ) : (
              
                <div className="profile-panel-content settings-content">

                  <p><strong>{t('dashboardSettings')}</strong></p>

                  <div className="theme-setting">
                    <div>
                      <strong>{t('appearance')}</strong>
                      <p>{t('choose_theme')}</p>
                    </div>
                  </div>

                  <p>	{t('dashboardVersion')}: 1.0</p>

                </div>

            )}

          </div>
        </div>
      )}

    </header>
  );
}

export default Navbar;
