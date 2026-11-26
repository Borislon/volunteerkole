import Icon from './Icon.jsx';
import { Link } from '../router.jsx';
import './Button.css';

/**
 * Общ бутон.
 * variant: primary | secondary | accent | ghost | danger
 * size: sm | md | lg
 * Ако е подадено `to`, се рендира като връзка.
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  to,
  full = false,
  icon,
  iconRight,
  className = '',
  children,
  ...rest
}) {
  const cls = `btn btn--${variant} btn--${size}${full ? ' btn--full' : ''} ${className}`.trim();
  const iconSize = size === 'sm' ? 16 : 18;
  const content = (
    <>
      {icon && <Icon name={icon} size={iconSize} />}
      <span>{children}</span>
      {iconRight && <Icon name={iconRight} size={iconSize} />}
    </>
  );
  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {content}
      </Link>
    );
  }
  return (
    <button type="button" className={cls} {...rest}>
      {content}
    </button>
  );
}
