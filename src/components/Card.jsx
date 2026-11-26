import './Card.css';

/** Универсална карта за представяне на информация. */
export default function Card({
  as: Tag = 'div',
  title,
  subtitle,
  action,
  footer,
  padded = true,
  hover = false,
  className = '',
  children,
  ...rest
}) {
  return (
    <Tag className={`card${hover ? ' card--hover' : ''} ${className}`.trim()} {...rest}>
      {(title || action) && (
        <div className="card__head">
          <div>
            {title && <h3 className="card__title">{title}</h3>}
            {subtitle && <p className="card__subtitle">{subtitle}</p>}
          </div>
          {action && <div className="card__action">{action}</div>}
        </div>
      )}
      <div className={padded ? 'card__body' : 'card__body card__body--flush'}>{children}</div>
      {footer && <div className="card__foot">{footer}</div>}
    </Tag>
  );
}
