import { Link } from '../router.jsx';
import './Logo.css';

/* Знакът: сърце, събрано в шепа – доброта, която се дава и приема. */
export function LogoMark({ size = 40 }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" focusable="false">
      <rect width="48" height="48" rx="14" fill="#0E6B5C" />
      <path d="M24 31C24 31 13 24.6 13 16a6 6 0 0 1 11-3.6A6 6 0 0 1 35 16C35 24.6 24 31 24 31z" fill="#fff" />
      <path d="M12 31.5c3 5.5 7 8 12 8s9-2.5 12-8" stroke="#F5B134" strokeWidth="3.2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export default function Logo({ light = false, size = 38 }) {
  return (
    <Link to="/" className={'logo' + (light ? ' logo--light' : '')} aria-label="Volunteer – начало">
      <LogoMark size={size} />
      <span className="logo__word">Volunteer</span>
    </Link>
  );
}
