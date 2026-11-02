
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
  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        <h2>VELZON</h2>
      </div>

      <div className="sidebar-menu">

        <p className="menu-title">MENU</p>

        <ul>
          <li className="active">
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
            <ChevronDown size={15} />
          </li>

          <li>
            <ShoppingCart size={18} />
            <span>Ecommerce</span>
            <ChevronDown size={15} />
          </li>

          <li>
            <Calendar size={18} />
            <span>Calendar</span>
          </li>

          <li>
            <MessageSquare size={18} />
            <span>Chat</span>
          </li>

          <li>
            <FileText size={18} />
            <span>Pages</span>
            <ChevronDown size={15} />
          </li>

          <li>
            <Layers size={18} />
            <span>Components</span>
            <ChevronDown size={15} />
          </li>

          <li>
            <BarChart3 size={18} />
            <span>Charts</span>
            <ChevronDown size={15} />
          </li>
        </ul>

      </div>
    </aside>
  );
}

export default Sidebar;
