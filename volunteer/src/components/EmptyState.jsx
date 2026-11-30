import Icon from './Icon.jsx';
import './EmptyState.css';

export default function EmptyState({ icon = 'inbox', title, text, action }) {
  return (
    <div className="empty">
      <span className="empty__icon">
        <Icon name={icon} size={26} />
      </span>
      <h3>{title}</h3>
      {text && <p>{text}</p>}
      {action && <div className="empty__action">{action}</div>}
    </div>
  );
}
