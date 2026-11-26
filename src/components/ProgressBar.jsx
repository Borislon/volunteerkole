import './ProgressBar.css';

export default function ProgressBar({ value, max, label, tone = 'primary' }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div
      className="progress"
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-label={label}
    >
      <div className={`progress__bar progress__bar--${tone}`} style={{ width: pct + '%' }} />
    </div>
  );
}
