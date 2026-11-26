/** Основна област за съдържанието. */
export default function Main({ children, className = '' }) {
  return (
    <main id="main" tabIndex={-1} className={`main ${className}`.trim()}>
      {children}
    </main>
  );
}
