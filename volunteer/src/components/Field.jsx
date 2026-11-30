import { useId } from 'react';

/**
 * Поле за формуляр с етикет, подсказка и грешка.
 * as: input (по подразбиране) | textarea | select
 */
export default function Field({ label, hint, error, as = 'input', children, className = '', ...rest }) {
  const id = useId();
  const Tag = as;
  const describedBy = error ? id + '-err' : hint ? id + '-hint' : undefined;
  return (
    <div className={`field ${className}`.trim()}>
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      <Tag id={id} className="input" aria-invalid={error ? 'true' : undefined} aria-describedby={describedBy} {...rest}>
        {children}
      </Tag>
      {error ? (
        <p className="field__error" id={id + '-err'}>
          {error}
        </p>
      ) : (
        hint && (
          <p className="field__hint" id={id + '-hint'}>
            {hint}
          </p>
        )
      )}
    </div>
  );
}
