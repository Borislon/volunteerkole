import Icon from './Icon.jsx';
import Avatar from './Avatar.jsx';
import { NavLink } from '../router.jsx';
import { ROLES } from '../data/constants.js';
import './Sidebar.css';

/** Странична навигация за таблата. items: [{ to, label, icon, end?, count? }] */
export default function Sidebar({ items, user }) {
  return (
    <aside className="sidebar" aria-label="Странична навигация">
      {user && (
        <div className="sidebar__user">
          <Avatar name={user.name} size={44} />
          <div className="sidebar__who">
            <p className="sidebar__name">{user.name}</p>
            <p className="sidebar__role">{ROLES[user.role]?.label}</p>
          </div>
        </div>
      )}
      <nav>
        <ul className="sidebar__list">
          {items.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} end={item.end} className="sidebar__link">
                <Icon name={item.icon} size={18} />
                <span>{item.label}</span>
                {item.count > 0 && <span className="sidebar__count">{item.count}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
