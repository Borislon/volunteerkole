import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import Main from '../components/Main.jsx';
import './layouts.css';

/** Общ layout за публичните страници: Header + Main + Footer. */
export default function PublicLayout({ children }) {
  return (
    <div className="shell">
      <a className="skip-link" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>
        Към съдържанието
      </a>
      <Header />
      <Main>{children}</Main>
      <Footer />
    </div>
  );
}
