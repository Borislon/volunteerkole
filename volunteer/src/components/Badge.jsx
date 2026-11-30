import './Badge.css';

/** tone: neutral | green | amber | red | navy */
export default function Badge({ tone = 'neutral', children, className = '' }) {
  return <span className={`badge badge--${tone} ${className}`.trim()}>{children}</span>;
}
