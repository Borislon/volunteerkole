import Card from '../../components/Card.jsx';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Avatar from '../../components/Avatar.jsx';
import StatCard from '../../components/StatCard.jsx';
import PageHeader from '../../components/PageHeader.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import { Link } from '../../router.jsx';
import { useData } from '../../context/DataContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { CATEGORIES, ROLES } from '../../data/constants.js';
import { findUser, hoursOf } from '../../data/selectors.js';
import { formatDate } from '../../utils/format.js';

export default function AdminDashboard() {
  const { data, setCampaignStatus, resetDemo } = useData();
  const toast = useToast();

  const volunteers = data.users.filter((u) => u.role === 'volunteer');
  const orgs = data.users.filter((u) => u.role === 'organization');
  const pending = data.campaigns.filter((c) => c.status === 'pending');
  const hours = volunteers.reduce((s, u) => s + hoursOf(data, u.id), 0);

  const byCategory = CATEGORIES.map((c) => ({ ...c, count: data.campaigns.filter((x) => x.category === c.id).length }));
  const max = Math.max(1, ...byCategory.map((c) => c.count));
  const recent = [...data.users].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5);

  const reset = () => {
    if (!window.confirm('Всички данни ще бъдат върнати към началните демо данни. Продължаваме ли?')) return;
    resetDemo();
    toast('Демо данните са възстановени');
  };

  return (
    <>
      <PageHeader
        title="Административен панел"
        subtitle="Общ поглед върху потребителите и кампаниите в платформата."
        actions={<Button variant="secondary" icon="refresh" onClick={reset}>Нулирай демо данните</Button>}
      />

      <div className="grid-stats">
        <StatCard icon="users" tone="green" label="Доброволци" value={volunteers.length} />
        <StatCard icon="building" tone="navy" label="Организации" value={orgs.length} />
        <StatCard icon="flag" tone="blue" label="Активни кампании" value={data.campaigns.filter((c) => c.status === 'active').length} />
        <StatCard icon="clock" tone="amber" label="Отработени часове" value={hours} />
      </div>

      <div className="dash-grid">
        <Card title="Кампании за одобрение" subtitle="Организациите чакат вашето решение." action={<Link to="/admin/campaigns">Всички</Link>}>
          {pending.length === 0 ? (
            <EmptyState icon="check" title="Всичко е прегледано" text="Няма кампании, които чакат одобрение." />
          ) : (
            <ul className="list">
              {pending.map((c) => (
                <li key={c.id} className="list__item">
                  <div>
                    <Link to={`/campaigns/${c.id}`} className="list__title">{c.title}</Link>
                    <p className="list__sub">{findUser(data, c.orgId)?.name}, {formatDate(c.date)}</p>
                  </div>
                  <div className="cell-actions">
                    <Button size="sm" onClick={() => { setCampaignStatus(c.id, 'active'); toast('Кампанията е одобрена'); }}>Одобри</Button>
                    <Button size="sm" variant="secondary" onClick={() => { setCampaignStatus(c.id, 'hidden'); toast('Кампанията е скрита'); }}>Откажи</Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card title="Кампании по категория">
          <ul className="bars">
            {byCategory.map((c) => (
              <li key={c.id} className="bars__row">
                <span className="bars__label">{c.name}</span>
                <span className="bars__track"><span className="bars__fill" style={{ width: `${(c.count / max) * 100}%` }} /></span>
                <span className="bars__val">{c.count}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card title="Последни регистрации" action={<Link to="/admin/users">Всички потребители</Link>} className="dash-section">
        <ul className="list">
          {recent.map((u) => (
            <li key={u.id} className="list__item">
              <div className="row-user">
                <Avatar name={u.name} size={38} />
                <div>
                  <p className="row-user__name">{u.name}</p>
                  <p className="row-user__sub">{u.email}</p>
                </div>
              </div>
              <div className="list__meta">
                <Badge tone={u.role === 'admin' ? 'navy' : u.role === 'organization' ? 'amber' : 'green'}>{ROLES[u.role].label}</Badge>
                <span className="row-user__sub">{formatDate(u.createdAt, true)}</span>
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}
