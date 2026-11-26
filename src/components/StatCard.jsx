import Icon from './Icon.jsx';
import './StatCard.css';

/** tone: green | amber | navy | blue */
export default function StatCard({ icon, label, value, hint, tone = 'green' }) {
  return (
    <div className="stat">
      <span className={`stat__icon stat__icon--${tone}`}>
        <Icon name={icon} size={22} />
      </span>
      <div>
        <p className="stat__label">{label}</p>
        <p className="stat__value">{value}</p>
        {hint && <p className="stat__hint">{hint}</p>}
      </div>
    </div>
  );
}
