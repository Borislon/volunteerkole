import { useState } from 'react';
import Field from '../components/Field.jsx';
import Button from '../components/Button.jsx';
import Icon from '../components/Icon.jsx';
import { Link, useRouter } from '../router.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { DEMO_ACCOUNTS, homeFor } from '../data/constants.js';

export default function Login() {
  const { login } = useAuth();
  const { navigate } = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const doLogin = (em, pw) => {
    const res = login(em, pw);
    if (!res.ok) return setError(res.error);
    navigate(homeFor(res.user.role));
  };

  const submit = (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) return setError('Попълнете имейл и парола.');
    doLogin(email, password);
  };

  return (
    <div className="container page auth">
      <aside className="auth__promo">
        <Icon name="heart" size={32} />
        <h2>Хубаво е да ви видим отново.</h2>
        <p>Влезте, за да видите кандидатурите си, отработените часове и новите кампании около вас.</p>
      </aside>

      <div className="auth__form">
        <h1>Вход</h1>
        <form onSubmit={submit} className="form-grid" noValidate>
          <Field label="Имейл" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Field label="Парола" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
          {error && <p className="field__error" role="alert">{error}</p>}
          <Button type="submit" size="lg" full>Вход</Button>
        </form>
        <p className="auth__switch">Нямате профил? <Link to="/register">Регистрирайте се</Link></p>

        <div className="demo">
          <p className="demo__title">Демо профили за разглеждане</p>
          <div className="demo__list">
            {DEMO_ACCOUNTS.map((a) => (
              <button key={a.email} type="button" className="demo__btn" onClick={() => doLogin(a.email, a.password)}>
                <strong>{a.label}</strong>
                <span>{a.email}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
