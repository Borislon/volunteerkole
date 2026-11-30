import { useState } from 'react';
import Icon from '../components/Icon.jsx';
import Card from '../components/Card.jsx';
import Badge from '../components/Badge.jsx';
import Button from '../components/Button.jsx';
import Field from '../components/Field.jsx';
import Avatar from '../components/Avatar.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { Link } from '../router.jsx';
import { useData } from '../context/DataContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { APPLICATION_STATUS, CAMPAIGN_STATUS, getCategory } from '../data/constants.js';
import { applicationOf, filledSpots, findCampaign, findUser } from '../data/selectors.js';
import { formatDate, hoursLabel, relativeDay, daysUntil } from '../utils/format.js';

export default function CampaignDetails({ params }) {
  const { data, apply, cancelApplication } = useData();
  const { user } = useAuth();
  const toast = useToast();
  const [message, setMessage] = useState('');

  const campaign = findCampaign(data, params.id);
  const canSeeHidden = user && campaign && (user.role === 'admin' || user.id === campaign.orgId);

  if (!campaign || (campaign.status !== 'active' && campaign.status !== 'completed' && !canSeeHidden)) {
    return (
      <div className="container page">
        <EmptyState
          icon="search"
          title="Кампанията не е намерена"
          text="Възможно е да е премахната или все още да не е одобрена."
          action={<Button to="/campaigns" variant="secondary">Към всички кампании</Button>}
        />
      </div>
    );
  }

  const cat = getCategory(campaign.category);
  const org = findUser(data, campaign.orgId);
  const filled = filledSpots(data, campaign);
  const left = Math.max(0, campaign.spots - filled);
  const status = CAMPAIGN_STATUS[campaign.status];
  const existing = user ? applicationOf(data, campaign.id, user.id) : null;
  const isPast = daysUntil(campaign.date) < 0;

  const submit = (e) => {
    e.preventDefault();
    apply(campaign.id, user.id, message.trim());
    setMessage('');
    toast('Кандидатурата е изпратена');
  };

  const renderApply = () => {
    if (campaign.status !== 'active') {
      return <p className="apply__note">Тази кампания не приема нови кандидатури{campaign.status === 'completed' ? ' – вече е приключила.' : ' в момента.'}</p>;
    }
    if (!user) {
      return (
        <>
          <p className="apply__note">Влезте в профила си, за да кандидатствате за тази кампания.</p>
          <Button to="/login" full>Вход</Button>
          <Button to="/register" variant="secondary" full>Създай профил</Button>
        </>
      );
    }
    if (user.role !== 'volunteer') {
      return (
        <>
          <p className="apply__note">Кандидатстват само профили на доброволци.</p>
          {user.id === campaign.orgId && <Button to="/organization/applications" variant="secondary" full>Виж кандидатурите</Button>}
        </>
      );
    }
    if (existing) {
      const s = APPLICATION_STATUS[existing.status];
      return (
        <>
          <div className="apply__status">
            <span>Вашата кандидатура</span>
            <Badge tone={s.tone}>{s.label}</Badge>
          </div>
          {existing.status === 'pending' && (
            <Button variant="danger" full onClick={() => { cancelApplication(existing.id); toast('Кандидатурата е оттеглена'); }}>
              Оттегли кандидатурата
            </Button>
          )}
        </>
      );
    }
    if (isPast) return <p className="apply__note">Датата на кампанията е минала.</p>;
    if (left === 0) return <p className="apply__note">Всички места са заети.</p>;
    return (
      <form onSubmit={submit} className="form-grid">
        <Field
          as="textarea"
          label="Кратко съобщение (по желание)"
          placeholder="Разкажете накратко защо искате да се включите"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={300}
        />
        <Button type="submit" full icon="heart">Кандидатствай</Button>
      </form>
    );
  };

  return (
    <div className="container page">
      <Link to="/campaigns" className="backlink"><Icon name="arrowLeft" size={16} />Всички кампании</Link>

      <div className="detail">
        <div className="detail__main">
          <div className="detail__badges">
            <Badge tone="neutral"><Icon name={cat.icon} size={14} />{cat.name}</Badge>
            {campaign.status !== 'active' && <Badge tone={status.tone}>{status.label}</Badge>}
            {campaign.status === 'active' && !isPast && <Badge tone="navy">{relativeDay(campaign.date)}</Badge>}
          </div>
          <h1 className="detail__title">{campaign.title}</h1>

          <ul className="facts">
            <li><Icon name="calendar" size={20} /><div><span>Дата</span><strong>{formatDate(campaign.date, true)}</strong></div></li>
            <li><Icon name="pin" size={20} /><div><span>Място</span><strong>{campaign.city}</strong></div></li>
            <li><Icon name="clock" size={20} /><div><span>Часове</span><strong>{hoursLabel(campaign.hours)}</strong></div></li>
            <li><Icon name="users" size={20} /><div><span>Места</span><strong>{filled} от {campaign.spots}</strong></div></li>
          </ul>

          <section className="detail__section">
            <h2>За кампанията</h2>
            <p>{campaign.description}</p>
          </section>

          <section className="detail__section">
            <h2>Какво ще правите</h2>
            <ul className="checklist">
              {campaign.tasks.map((t) => (
                <li key={t}><Icon name="check" size={18} />{t}</li>
              ))}
            </ul>
          </section>

          <Card className="orgbox">
            <Avatar name={org?.name || '?'} size={52} />
            <div>
              <p className="orgbox__label">Организатор</p>
              <h3>{org?.name}</h3>
              <p className="orgbox__bio">{org?.bio}</p>
            </div>
          </Card>
        </div>

        <aside className="detail__aside">
          <Card className="apply">
            <h3>Включете се</h3>
            <div className="apply__spots">
              <ProgressBar value={filled} max={campaign.spots} label="Заети места" />
              <p>{left > 0 ? `${left} свободни места` : 'Няма свободни места'}</p>
            </div>
            {renderApply()}
            {user?.role === 'volunteer' && (
              <Button to={`/messages?campaign=${campaign.id}`} variant="secondary" icon="chat" full>
                Пиши на организацията
              </Button>
            )}
          </Card>
        </aside>
      </div>
    </div>
  );
}
