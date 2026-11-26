import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useData } from './DataContext.jsx';

const SESSION_KEY = 'volunteer.session.v1';
const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const { data, registerUser } = useData();
  const [userId, setUserId] = useState(() => {
    try {
      return localStorage.getItem(SESSION_KEY);
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (userId) localStorage.setItem(SESSION_KEY, userId);
      else localStorage.removeItem(SESSION_KEY);
    } catch {
      /* ignore */
    }
  }, [userId]);

  const user = useMemo(() => {
    const u = data.users.find((x) => x.id === userId);
    return u && !u.blocked ? u : null;
  }, [data.users, userId]);

  const login = useCallback(
    (email, password) => {
      const u = data.users.find((x) => x.email.toLowerCase() === email.trim().toLowerCase() && x.password === password);
      if (!u) return { ok: false, error: 'Грешен имейл или парола.' };
      if (u.blocked) return { ok: false, error: 'Този профил е блокиран. Свържете се с администратор.' };
      setUserId(u.id);
      return { ok: true, user: u };
    },
    [data.users],
  );

  const register = useCallback(
    (fields) => {
      const res = registerUser(fields);
      if (res.ok) setUserId(res.user.id);
      return res;
    },
    [registerUser],
  );

  const logout = useCallback(() => setUserId(null), []);

  const value = useMemo(() => ({ user, login, register, logout }), [user, login, register, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
