import { NavLink } from 'react-router-dom';
import './MobileNav.css';

const tabs = [
  { path: '/', label: 'Home', icon: '🏠', id: 'home' },
  { path: '/magazines', label: 'Magazines', icon: '📚', id: 'magazines' },
  { path: '/photos', label: 'Send Pics', icon: '📸', id: 'photos' },
  { path: '/cart', label: 'Cart', icon: '🛒', id: 'cart' },
  { path: '/orders', label: 'Orders', icon: '📦', id: 'orders' },
  { path: '/contact', label: 'Contact', icon: '📞', id: 'contact' },
];

export default function MobileNav() {
  return (
    <nav className="mobile-nav-container">
      <div className="bubbled-nav">
        {tabs.map((tab) => (
            <NavLink
              key={tab.id}
              to={tab.path}
              className={({ isActive: active }) =>
                `nav-bubble nav-bubble-${tab.id} ${active ? 'active' : ''}`
              }
              title={tab.label}
            >
              <span className="nav-icon">{tab.icon}</span>
              <span className="nav-tooltip">{tab.label}</span>
            </NavLink>
          ))}
      </div>
    </nav>
  );
}
