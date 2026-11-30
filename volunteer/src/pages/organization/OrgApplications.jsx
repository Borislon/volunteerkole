import { useState } from 'react';
import Card from '../../components/Card.jsx';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Avatar from '../../components/Avatar.jsx';
import PageHeader from '../../components/PageHeader.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import { Link } from '../../router.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useData } from '../../context/DataContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { APPLICATION_STATUS } from '../../data/constants.js';
import { findCampaign, findUser, hoursOf } from '../../data/selectors.js';
import { formatDateShort, hoursLabel } from '../../utils/format.js';

const tabs = [
  { id: 'pending', label: 'Чакащи' },
  { id: 'approved', label: 'Одобрени' },
  { id: 'rejected', label: 'Отказани' },
  { id: 'completed', label: 'Завършени' },
  { id: 'all', label: 'Всички' },
];

export default function OrgApplications() {
  const { user } = useAuth();
  const { data, setApplicationStatus } = useData();
  const toast = useToast();
  const [tab, setTab] = useState('pending');

  const ids = new Set(data.campaigns.filter((c) => c.orgId === user.id).map((c) => c.id));
  const all = data.applications.filter((a) => ids.has(a.campaignId));
  const rows = all
    .filter((a) => tab === 'all' || a.status === tab)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  const decide = (app, status) => {
    setApplicationStatus(app.id, status);
    toast(status === 'approved' ? 'Кандидатурата е одобрена' : 'Кандидатурата е отказана');
  };

  return (
    <>
      <PageHeader title="Кандидатури" subtitle="Преглеждайте кандидатите за вашите кампании и им отговаряйте." />

      <div className="chips" role="group" aria-label="Филтър по статус">
        {tabs.map((t) => (
          <button key={t.id} type="button" className={'chip' + (tab === t.id ? ' is-active' : '')} aria-pressed={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
            {t.id !== 'all' && <span className="chip__count">{all.filter((a) => a.status === t.id).length}</span>}
          </button>
        ))}
      </div>

      {rows.length === 0 ? (
        <Card><EmptyState icon="inbox" title="Няма кандидатури в този списък" text="Когато доброволци кандидатстват, ще ги видите тук." /></Card>
      ) : (
        <div className="applist">
          {rows.map((a) => {
            const v = findUser(data, a.userId);
            const c = findCampaign(data, a.campaignId);
            const s = APPLICATION_STATUS[a.status];
            return (
              <Card key={a.id} className="appcard">
                <div className="appcard__who row-user">
                  <Avatar name={v?.name || '?'} size={46} />
                  <div>
                    <p className="row-user__name">{v?.name}</p>
                    <p className="row-user__sub">{v?.city}, {hoursLabel(hoursOf(data, a.userId))} опит</p>
                  </div>
                </div>
                <div className="appcard__what">
                  <p className="row-user__sub">Кандидатства за</p>
                  <Link to={`/campaigns/${c?.id}`} className="list__title">{c?.title}</Link>
                  <p className="row-user__sub">Подадена на {formatDateShort(a.createdAt)}</p>
                  {a.message && <blockquote className="appcard__msg">{a.message}</blockquote>}
                </div>
                <div className="appcard__act">
                  <Badge tone={s.tone}>{s.label}</Badge>
                  <Button to={`/messages?campaign=${a.campaignId}&volunteer=${a.userId}`} size="sm" variant="ghost" icon="chat">
                    Съобщение
                  </Button>
                  {a.status === 'pending' && (
                    <div className="cell-actions">
                      <Button size="sm" icon="check" onClick={() => decide(a, 'approved')}>Одобри</Button>
                      <Button size="sm" variant="secondary" icon="x" onClick={() => decide(a, 'rejected')}>Откажи</Button>
                    </div>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </>
  );
}
