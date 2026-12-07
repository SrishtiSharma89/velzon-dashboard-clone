
import { useState } from 'react';
import { NavLink } from 'react-router';

import {
  LayoutDashboard,
  BarChart3,
  KeyRound,
  LogIn,
  UserPlus,
  LogOut,
  ChevronDown,
  ShoppingCart,
  Store,
  BriefcaseBusiness,
  Bitcoin,
  FolderKanban,
  Newspaper,
  Image,
} from 'lucide-react';

import './Sidebar.css';

function Sidebar({ isOpen, onClose }) {
  const [activeMenu, setActiveMenu] = useState('dashboard');

  const toggleMenu = (menu) => {
    setActiveMenu(activeMenu === menu ? null : menu);
  };

  return (
    <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>

      <div className="sidebar-logo">
        <h2>VELZON</h2>
      </div>

      <div className="sidebar-menu">

        <p className="menu-title">MENU</p>

        <ul>
          <li>
            <div
              className="menu-item"
              onClick={() => toggleMenu('dashboard')}
            >
              <LayoutDashboard size={18} />
              <span>Dashboard</span>

              <ChevronDown
                size={15}
                style={{
                  marginLeft: 'auto',
                  transform:
                    activeMenu === 'dashboard'
                      ? 'rotate(180deg)'
                      : 'rotate(0deg)'
                }}
              />
            </div>

            {activeMenu === 'dashboard' && (
              <ul className="submenu">
                <li>
                  <NavLink
                    to="/dashboard-analytics"
                    end
                    onClick={onClose}
                    className={({ isActive }) => (isActive ? 'active' : '')}
                  >
                    <BarChart3 size={15} />
                    <span>Analytics</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/dashboard-ecommerce"
                    onClick={onClose}
                    className={({ isActive }) => (isActive ? 'active' : '')}
                  >
                    <ShoppingCart size={15} />
                    <span>E-commerce</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/dashboard-crm"
                    onClick={onClose}
                    className={({ isActive }) => (isActive ? 'active' : '')}
                  >
                    <BriefcaseBusiness size={15} />
                    <span>CRM</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/dashboard-crypto"
                    onClick={onClose}
                    className={({ isActive }) => (isActive ? 'active' : '')}
                  >
                    <Bitcoin size={15} />
                    <span>Crypto</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/dashboard-projects"
                    onClick={onClose}
                    className={({ isActive }) => (isActive ? 'active' : '')}
                  >
                    <FolderKanban size={15} />
                    <span>Projects</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/dashboard-job"
                    onClick={onClose}
                    className={({ isActive }) => (isActive ? 'active' : '')}
                  >
                    <BriefcaseBusiness size={15} />
                    <span>Job</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/dashboard-blog"
                    onClick={onClose}
                    className={({ isActive }) => (isActive ? 'active' : '')}
                  >
                    <Newspaper size={15} />
                    <span>Blog</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/dashboard-nft"
                    onClick={onClose}
                    className={({ isActive }) => (isActive ? 'active' : '')}
                  >
                    <Image size={15} />
                    <span>NFT</span>
                  </NavLink>
                </li>
              </ul>
            )}
          </li>
        </ul>

        <p className="menu-title">PAGES</p>

        <ul>
          <li>
            <div
              className="menu-item"
              onClick={() => toggleMenu('authentication')}
            >
              <KeyRound size={18} />
              <span>Authentication</span>

              <ChevronDown
                size={15}
                style={{
                  marginLeft: 'auto',
                  transform:
                    activeMenu === 'authentication'
                      ? 'rotate(180deg)'
                      : 'rotate(0deg)'
                }}
              />
            </div>

            {activeMenu === 'authentication' && (
              <ul className="submenu">

                <li>
                  <NavLink to="/auth-signin-basic" onClick={onClose}>
                    <LogIn size={15} />
                    <span>Sign In</span>
                  </NavLink>
                </li>

                <li>
                  <NavLink to="/auth-signup-basic" onClick={onClose}>
                    <UserPlus size={15} />
                    <span>Sign Up</span>
                  </NavLink>
                </li>

                <li>
                  <NavLink to="/auth-pass-reset-basic" onClick={onClose}>
                    <KeyRound size={15} />
                    <span>Forgot Password</span>
                  </NavLink>
                </li>

                <li>
                  <NavLink to="/auth-logout-basic" onClick={onClose}>
                    <LogOut size={15} />
                    <span>Logout</span>
                  </NavLink>
                </li>

              </ul>
            )}
          </li>
        </ul>

      </div>
    </aside>
  );
}

export default Sidebar;
