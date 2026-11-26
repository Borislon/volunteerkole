import Card from '../../components/Card.jsx';
import Icon from '../../components/Icon.jsx';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import StatCard from '../../components/StatCard.jsx';
import ProgressBar from '../../components/ProgressBar.jsx';
import PageHeader from '../../components/PageHeader.jsx';
import CampaignCard from '../../components/CampaignCard.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import { Link } from '../../router.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useData } from '../../context/DataContext.jsx';
import { BADGES } from '../../data/constants.js';
import { findCampaign, hoursOf, nextBadge } from '../../data/selectors.js';
import { formatDate, hoursLabel, relativeDay, todayISO } from '../../utils/format.js';

export default function VolunteerDashboard() {
  const { user } = useAuth();
  const { data } = useData();
  const mine = data.applications.filter((a) => a.userId === user.id);
  const hours = hoursOf(data, user.id);
  const done = mine.filter((a) => a.status === 'completed').length;
  const pending = mine.filter((a) => a.status === 'pending').length;
  const next = nextBadge(hours);
  const prevThreshold = [...BADGES].reverse().find((b) => hours >= b.hours)?.hours || 0;

  const upcoming = mine
    .filter((a) => a.status === 'approved')
    .map((a) => ({ app: a, campaign: findCampaign(data, a.campaignId) }))
    .filter((x) => x.campaign)
    .sort((a, b) => a.campaign.date.localeCompare(b.campaign.date));

  const appliedIds = new Set(mine.map((a) => a.campaignId));
  const today = todayISO();
  const suggestions = data.campaigns
    .filter((c) => c.status === 'active' && c.date >= today && !appliedIds.has(c.id))
    .sort((a, b) => (b.city === user.city) - (a.city === user.city) || a.date.localeCompare(b.date))
    .slice(0, 3);

  return (
    <>
      <PageHeader
        title={`Здравей, ${user.name.split(' ')[0]}`}
        subtitle="Ето накратко как върви вашето доброволчество."
        actions={<Button to="/campaigns" icon="search">Намери кампания</Button>}
      />

      <div className="grid-stats">
        <StatCard icon="clock" tone="green" label="Отработени часове" value={hours} />
        <StatCard icon="check" tone="navy" label="Завършени кампании" value={done} />
        <StatCard icon="calendar" tone="blue" label="Предстоящи" value={upcoming.length} />
        <StatCard icon="inbox" tone="amber" label="Чакат отговор" value={pending} />
      </div>

      <div className="dash-grid">
        <Card title="Значки" subtitle={next ? `Още ${hoursLabel(next.hours - hours)} до „${next.name}“` : 'Отключили сте всички значки!'}>
          {next && (
            <div className="badge-progress">
              <ProgressBar value={hours - prevThreshold} max={next.hours - prevThreshold} label="Прогрес към следваща значка" tone="accent" />
            </div>
          )}
          <ul className="medals">
            {BADGES.map((b) => {
              const earned = hours >= b.hours;
              return (
                <li key={b.id} className={'medal' + (earned ? ' is-earned' : '')}>
                  <span className="medal__icon"><Icon name={b.icon} size={22} /></span>
                  <strong>{b.name}</strong>
                  <span>{earned ? 'Получена' : `${b.hours} часа`}</span>
                </li>
              );
            })}
          </ul>
        </Card>

        <Card title="Предстоящи кампании" action={<Link to="/volunteer/applications">Всички</Link>}>
          {upcoming.length === 0 ? (
            <EmptyState icon="calendar" title="Нямате одобрени кампании" text="Когато организация одобри кандидатурата ви, кампанията ще се появи тук." />
          ) : (
            <ul className="list">
              {upcoming.slice(0, 4).map(({ app, campaign }) => (
                <li key={app.id} className="list__item">
                  <div>
                    <Link to={`/campaigns/${campaign.id}`} className="list__title">{campaign.title}</Link>
                    <p className="list__sub">{formatDate(campaign.date)}, {campaign.city}</p>
                  </div>
                  <Badge tone="green">{relativeDay(campaign.date)}</Badge>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      {suggestions.length > 0 && (
        <section className="dash-section">
          <h2>Подбрани за вас</h2>
          <div className="grid-cards">
            {suggestions.map((c) => (
              <CampaignCard key={c.id} campaign={c} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
