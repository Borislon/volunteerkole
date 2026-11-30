import Header from '../components/Header.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Main from '../components/Main.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useData } from '../context/DataContext.jsx';
import { totalUnread } from '../data/selectors.js';
import './layouts.css';

function menuFor(user, data) {
  const unread = user.role === 'admin' ? 0 : totalUnread(data, user);
  if (user.role === 'volunteer') {
    return [
      { to: '/volunteer', label: 'Табло', icon: 'grid', end: true },
      { to: '/volunteer/applications', label: 'Моите кандидатури', icon: 'list' },
      { to: '/messages', label: 'Съобщения', icon: 'chat', count: unread },
      { to: '/campaigns', label: 'Разгледай кампании', icon: 'search' },
      { to: '/profile', label: 'Профил', icon: 'user' },
    ];
  }
  if (user.role === 'organization') {
    const mine = new Set(data.campaigns.filter((c) => c.orgId === user.id).map((c) => c.id));
    const pending = data.applications.filter((a) => mine.has(a.campaignId) && a.status === 'pending').length;
    return [
      { to: '/organization', label: 'Табло', icon: 'grid', end: true },
      { to: '/organization/campaigns', label: 'Моите кампании', icon: 'flag', end: true },
      { to: '/organization/campaigns/new', label: 'Нова кампания', icon: 'plus' },
      { to: '/organization/applications', label: 'Кандидатури', icon: 'inbox', count: pending },
      { to: '/messages', label: 'Съобщения', icon: 'chat', count: unread },
      { to: '/profile', label: 'Профил', icon: 'user' },
    ];
  }
  const pendingCampaigns = data.campaigns.filter((c) => c.status === 'pending').length;
  return [
    { to: '/admin', label: 'Табло', icon: 'grid', end: true },
    { to: '/admin/users', label: 'Потребители', icon: 'users' },
    { to: '/admin/campaigns', label: 'Кампании', icon: 'flag', count: pendingCampaigns },
    { to: '/profile', label: 'Профил', icon: 'user' },
  ];
}

/** Layout за страниците след вход: Header + Sidebar + Main. */
export default function DashboardLayout({ children }) {
  const { user } = useAuth();
  const { data } = useData();
  return (
    <div className="shell">
      <a className="skip-link" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>
        Към съдържанието
      </a>
      <Header />
      <div className="container dash">
        <Sidebar items={menuFor(user, data)} user={user} />
        <Main className="main--dash">{children}</Main>
      </div>
    </div>
  );
}
