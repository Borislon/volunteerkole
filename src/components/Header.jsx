import { useEffect, useRef, useState } from 'react';
import Logo from './Logo.jsx';
import Button from './Button.jsx';
import Avatar from './Avatar.jsx';
import Icon from './Icon.jsx';
import { NavLink, Link, useRouter } from '../router.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { homeFor } from '../data/constants.js';
import './Header.css';

const links = [
  { to: '/', label: 'Начало', end: true },
  { to: '/campaigns', label: 'Кампании' },
  { to: '/about', label: 'За платформата' },
];

export default function Header() {
  const { user, logout } = useAuth();
  const { path, navigate } = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const userRef = useRef(null);

  useEffect(() => {
    setMenuOpen(false);
    setUserOpen(false);
  }, [path]);

  useEffect(() => {
    const onDown = (e) => {
      if (userRef.current && !userRef.current.contains(e.target)) setUserOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setUserOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="container header__inner">
        <Logo />

        <button
          type="button"
          className="header__toggle"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          aria-label={menuOpen ? 'Затвори менюто' : 'Отвори менюто'}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <Icon name={menuOpen ? 'x' : 'menu'} size={24} />
        </button>

        <div id="site-menu" className={'header__menu' + (menuOpen ? ' is-open' : '')}>
          <nav className="header__nav" aria-label="Основна навигация">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className="header__link">
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="header__actions">
            {!user && (
              <>
                <Button to="/login" variant="ghost">Вход</Button>
                <Button to="/register">Регистрация</Button>
              </>
            )}

            {user && (
              <>
                <Button to={homeFor(user.role)} variant="secondary" icon="grid">Моето табло</Button>

                <div className="usermenu header__user" ref={userRef}>
                  <button
                    type="button"
                    className="usermenu__btn"
                    aria-haspopup="menu"
                    aria-expanded={userOpen}
                    onClick={() => setUserOpen((o) => !o)}
                  >
                    <Avatar name={user.name} size={34} />
                    <span className="usermenu__name">{user.name.split(' ')[0]}</span>
                    <Icon name="chevron" size={16} />
                  </button>
                  {userOpen && (
                    <div className="usermenu__dropdown" role="menu">
                      <Link to="/profile" role="menuitem"><Icon name="user" size={18} />Профил</Link>
                      <button type="button" role="menuitem" onClick={handleLogout}>
                        <Icon name="logout" size={18} />Изход
                      </button>
                    </div>
                  )}
                </div>

                <div className="header__mobile-user">
                  <Button to="/profile" variant="ghost" icon="user" full>Профил</Button>
                  <Button variant="ghost" icon="logout" full onClick={handleLogout}>Изход</Button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
