// Лек hash-router без външни зависимости (работи и при отваряне от файл).
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const RouterContext = createContext(null);
const readHash = () => window.location.hash.replace(/^#/, '') || '/';

export function Router({ children }) {
  const [hash, setHash] = useState(readHash);

  useEffect(() => {
    const onChange = () => {
      setHash(readHash());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  const navigate = useCallback((to) => {
    if (readHash() !== to) window.location.hash = to;
  }, []);

  const value = useMemo(() => {
    const [path, search = ''] = hash.split('?');
    return { path: path || '/', query: new URLSearchParams(search), navigate };
  }, [hash, navigate]);

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export const useRouter = () => useContext(RouterContext);

export function matchPath(pattern, path) {
  const a = pattern.split('/').filter(Boolean);
  const b = path.split('/').filter(Boolean);
  if (a.length !== b.length) return null;
  const params = {};
  for (let i = 0; i < a.length; i++) {
    if (a[i].startsWith(':')) params[a[i].slice(1)] = decodeURIComponent(b[i]);
    else if (a[i] !== b[i]) return null;
  }
  return params;
}

export function Link({ to, children, ...rest }) {
  return (
    <a href={'#' + to} {...rest}>
      {children}
    </a>
  );
}

export function NavLink({ to, end = false, className = '', activeClassName = 'is-active', children, ...rest }) {
  const { path } = useRouter();
  const active = end ? path === to : path === to || path.startsWith(to + '/');
  return (
    <a
      href={'#' + to}
      className={className + (active ? ' ' + activeClassName : '')}
      aria-current={active ? 'page' : undefined}
      {...rest}
    >
      {children}
    </a>
  );
}

export function Redirect({ to }) {
  useEffect(() => {
    window.location.replace('#' + to);
  }, [to]);
  return null;
}
