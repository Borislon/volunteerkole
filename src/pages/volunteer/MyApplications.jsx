import { useState } from 'react';
import Card from '../../components/Card.jsx';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import PageHeader from '../../components/PageHeader.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import { Link } from '../../router.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useData } from '../../context/DataContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { APPLICATION_STATUS } from '../../data/constants.js';
import { findCampaign, findUser } from '../../data/selectors.js';
import { formatDate, hoursLabel } from '../../utils/format.js';

const tabs = [
  { id: 'all', label: 'Всички' },
  { id: 'pending', label: 'Чакащи' },
  { id: 'approved', label: 'Одобрени' },
  { id: 'completed', label: 'Завършени' },
  { id: 'rejected', label: 'Отказани' },
];

export default function MyApplications() {
  const { user } = useAuth();
  const { data, cancelApplication } = useData();
  const toast = useToast();
  const [tab, setTab] = useState('all');

  const rows = data.applications
    .filter((a) => a.userId === user.id && (tab === 'all' || a.status === tab))
    .map((a) => ({ app: a, campaign: findCampaign(data, a.campaignId) }))
    .filter((x) => x.campaign)
    .sort((a, b) => b.campaign.date.localeCompare(a.campaign.date));

  return (
    <>
      <PageHeader title="Моите кандидатури" subtitle="Следете какво е станало с всяка ваша кандидатура." />

      <div className="chips" role="group" aria-label="Филтър по статус">
        {tabs.map((t) => (
          <button key={t.id} type="button" className={'chip' + (tab === t.id ? ' is-active' : '')} aria-pressed={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </div>

      <Card padded={false}>
        {rows.length === 0 ? (
          <EmptyState
            icon="inbox"
            title="Няма кандидатури в този списък"
            text="Разгледайте предстоящите кампании и кандидатствайте за тези, които ви допадат."
            action={<Button to="/campaigns">Към кампаниите</Button>}
          />
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr><th>Кампания</th><th>Дата</th><th>Часове</th><th>Статус</th><th /></tr>
              </thead>
              <tbody>
                {rows.map(({ app, campaign }) => (
                  <tr key={app.id}>
                    <td>
                      <Link to={`/campaigns/${campaign.id}`} className="row-user__name">{campaign.title}</Link>
                      <p className="row-user__sub">{findUser(data, campaign.orgId)?.name}, {campaign.city}</p>
                    </td>
                    <td>{formatDate(campaign.date, true)}</td>
                    <td>{hoursLabel(campaign.hours)}</td>
                    <td><Badge tone={APPLICATION_STATUS[app.status].tone}>{APPLICATION_STATUS[app.status].label}</Badge></td>
                    <td>
                      <div className="cell-actions">
                        {app.status === 'pending' && (
                          <Button size="sm" variant="danger" onClick={() => { cancelApplication(app.id); toast('Кандидатурата е оттеглена'); }}>
                            Оттегли
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </>
  );
}
