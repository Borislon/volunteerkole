import Card from '../../components/Card.jsx';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Avatar from '../../components/Avatar.jsx';
import StatCard from '../../components/StatCard.jsx';
import PageHeader from '../../components/PageHeader.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import { Link } from '../../router.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useData } from '../../context/DataContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { CAMPAIGN_STATUS } from '../../data/constants.js';
import { filledSpots, findCampaign, findUser } from '../../data/selectors.js';
import { formatDate } from '../../utils/format.js';

export default function OrgDashboard() {
  const { user } = useAuth();
  const { data, setApplicationStatus } = useData();
  const toast = useToast();

  const campaigns = data.campaigns.filter((c) => c.orgId === user.id);
  const ids = new Set(campaigns.map((c) => c.id));
  const apps = data.applications.filter((a) => ids.has(a.campaignId));
  const pending = apps.filter((a) => a.status === 'pending');
  const volunteers = new Set(apps.filter((a) => a.status === 'approved' || a.status === 'completed').map((a) => a.userId)).size;
  const hours = apps.filter((a) => a.status === 'completed').reduce((s, a) => s + (findCampaign(data, a.campaignId)?.hours || 0), 0);

  const decide = (app, status) => {
    setApplicationStatus(app.id, status);
    toast(status === 'approved' ? 'Кандидатурата е одобрена' : 'Кандидатурата е отказана');
  };

  return (
    <>
      <PageHeader
        title={user.name}
        subtitle="Преглед на кампаниите и кандидатурите на вашата организация."
        actions={<Button to="/organization/campaigns/new" icon="plus">Нова кампания</Button>}
      />

      <div className="grid-stats">
        <StatCard icon="flag" tone="green" label="Активни кампании" value={campaigns.filter((c) => c.status === 'active').length} />
        <StatCard icon="inbox" tone="amber" label="Чакащи кандидатури" value={pending.length} />
        <StatCard icon="users" tone="blue" label="Доброволци" value={volunteers} />
        <StatCard icon="clock" tone="navy" label="Отработени часове" value={hours} />
      </div>

      <div className="dash-grid">
        <Card title="Кандидатури за преглед" action={<Link to="/organization/applications">Всички</Link>}>
          {pending.length === 0 ? (
            <EmptyState icon="check" title="Няма чакащи кандидатури" text="Новите кандидатури ще се появят тук." />
          ) : (
            <ul className="list">
              {pending.slice(0, 4).map((a) => {
                const v = findUser(data, a.userId);
                const c = findCampaign(data, a.campaignId);
                return (
                  <li key={a.id} className="list__item">
                    <div className="row-user">
                      <Avatar name={v?.name || '?'} size={38} />
                      <div>
                        <p className="row-user__name">{v?.name}</p>
                        <p className="row-user__sub">{c?.title}</p>
                      </div>
                    </div>
                    <div className="cell-actions">
                      <Button size="sm" onClick={() => decide(a, 'approved')}>Одобри</Button>
                      <Button size="sm" variant="secondary" onClick={() => decide(a, 'rejected')}>Откажи</Button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>

        <Card title="Вашите кампании" action={<Link to="/organization/campaigns">Управление</Link>}>
          {campaigns.length === 0 ? (
            <EmptyState icon="flag" title="Още нямате кампании" text="Публикувайте първата си кампания и намерете доброволци." action={<Button to="/organization/campaigns/new">Нова кампания</Button>} />
          ) : (
            <ul className="list">
              {campaigns.slice(0, 5).map((c) => (
                <li key={c.id} className="list__item">
                  <div>
                    <Link to={`/campaigns/${c.id}`} className="list__title">{c.title}</Link>
                    <p className="list__sub">{formatDate(c.date)}, {filledSpots(data, c)} от {c.spots} места</p>
                  </div>
                  <Badge tone={CAMPAIGN_STATUS[c.status].tone}>{CAMPAIGN_STATUS[c.status].label}</Badge>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </>
  );
}
