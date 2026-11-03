
import { useState } from 'react';

import {
  LayoutDashboard,
  ShoppingCart,
  Calendar,
  MessageSquare,
  FileText,
  Layers,
  BarChart3,
  ChevronDown
} from 'lucide-react';

import './Sidebar.css';

function Sidebar() {
  const [activeMenu, setActiveMenu] = useState(null);

  const toggleMenu = (menu) => {
    setActiveMenu(activeMenu === menu ? null : menu);
  };

  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        <h2>VELZON</h2>
      </div>

      <div className="sidebar-menu">

        <p className="menu-title">MENU</p>

        <ul>

          {/* Dashboard */}
          <li>
            <div
              className="menu-item active"
              onClick={() => toggleMenu('dashboard')}
            >
              <LayoutDashboard size={18} />
              <span>Dashboard</span>
              <ChevronDown size={15} />
            </div>

            {activeMenu === 'dashboard' && (
              <ul className="submenu">
                <li>Analytics</li>
                <li>CRM</li>
                <li>Ecommerce Dashboard</li>
              </ul>
            )}
          </li>

          {/* Ecommerce */}
          <li>
            <div
              className="menu-item"
              onClick={() => toggleMenu('ecommerce')}
            >
              <ShoppingCart size={18} />
              <span>Ecommerce</span>
              <ChevronDown size={15} />
            </div>

            {activeMenu === 'ecommerce' && (
              <ul className="submenu">
                <li>Products</li>
                <li>Orders</li>
                <li>Customers</li>
              </ul>
            )}
          </li>

          <li>
            <div className="menu-item">
              <Calendar size={18} />
              <span>Calendar</span>
            </div>
          </li>

          <li>
            <div className="menu-item">
              <MessageSquare size={18} />
              <span>Chat</span>
            </div>
          </li>

          <li>
            <div className="menu-item">
              <FileText size={18} />
              <span>Pages</span>
              <ChevronDown size={15} />
            </div>
          </li>

          <li>
            <div className="menu-item">
              <Layers size={18} />
              <span>Components</span>
              <ChevronDown size={15} />
            </div>
          </li>

          <li>
            <div className="menu-item">
              <BarChart3 size={18} />
              <span>Charts</span>
              <ChevronDown size={15} />
            </div>
          </li>

        </ul>

      </div>
    </aside>
  );
}

export default Sidebar;
