import Logo from './Logo.jsx';
import { Link } from '../router.jsx';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo light />
          <p>
            Свързваме хора, които искат да помагат, с организации, които имат нужда от тях. Малките действия правят
            големи промени.
          </p>
        </div>

        <nav aria-label="Платформа">
          <h4>Платформа</h4>
          <ul>
            <li><Link to="/campaigns">Кампании</Link></li>
            <li><Link to="/about">За платформата</Link></li>
            <li><Link to="/register">Регистрация</Link></li>
            <li><Link to="/login">Вход</Link></li>
          </ul>
        </nav>

        <nav aria-label="Категории">
          <h4>Категории</h4>
          <ul>
            <li><Link to="/campaigns?category=environment">Околна среда</Link></li>
            <li><Link to="/campaigns?category=education">Образование</Link></li>
            <li><Link to="/campaigns?category=social">Социални грижи</Link></li>
            <li><Link to="/campaigns?category=animals">Животни</Link></li>
          </ul>
        </nav>

        <div>
          <h4>Контакти</h4>
          <ul>
            <li>hello@volunteer.bg</li>
            <li>Пловдив, България</li>
          </ul>
        </div>
      </div>
      <div className="container footer__bottom">
        <p>© {new Date().getFullYear()} Volunteer. Учебен проект.</p>
      </div>
    </footer>
  );
}
