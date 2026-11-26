import { useState } from 'react';
import Card from '../../components/Card.jsx';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import PageHeader from '../../components/PageHeader.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import { Link } from '../../router.jsx';
import { useData } from '../../context/DataContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { CAMPAIGN_STATUS } from '../../data/constants.js';
import { findUser } from '../../data/selectors.js';
import { formatDate } from '../../utils/format.js';

const tabs = [
  { id: 'all', label: 'Всички' },
  { id: 'pending', label: 'Чакат одобрение' },
  { id: 'active', label: 'Активни' },
  { id: 'completed', label: 'Приключили' },
  { id: 'hidden', label: 'Скрити' },
];

export default function AdminCampaigns() {
  const { data, setCampaignStatus, deleteCampaign } = useData();
  const toast = useToast();
  const [tab, setTab] = useState('all');

  const rows = data.campaigns.filter((c) => tab === 'all' || c.status === tab).sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  const setStatus = (c, status, msg) => {
    setCampaignStatus(c.id, status);
    toast(msg);
  };

  const remove = (c) => {
    if (!window.confirm(`Да изтрием ли „${c.title}“ и всички нейни кандидатури?`)) return;
    deleteCampaign(c.id);
    toast('Кампанията е изтрита');
  };

  return (
    <>
      <PageHeader title="Кампании" subtitle="Одобрявайте нови кампании и скривайте неподходящо съдържание." />

      <div className="chips" role="group" aria-label="Филтър по статус">
        {tabs.map((t) => (
          <button key={t.id} type="button" className={'chip' + (tab === t.id ? ' is-active' : '')} aria-pressed={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
            {t.id !== 'all' && <span className="chip__count">{data.campaigns.filter((c) => c.status === t.id).length}</span>}
          </button>
        ))}
      </div>

      <Card padded={false}>
        {rows.length === 0 ? (
          <EmptyState icon="flag" title="Няма кампании в този списък" />
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr><th>Кампания</th><th>Организация</th><th>Дата</th><th>Статус</th><th /></tr>
              </thead>
              <tbody>
                {rows.map((c) => {
                  const s = CAMPAIGN_STATUS[c.status];
                  return (
                    <tr key={c.id}>
                      <td>
                        <Link to={`/campaigns/${c.id}`} className="row-user__name">{c.title}</Link>
                        <p className="row-user__sub">{c.city}</p>
                      </td>
                      <td>{findUser(data, c.orgId)?.name}</td>
                      <td>{formatDate(c.date, true)}</td>
                      <td><Badge tone={s.tone}>{s.label}</Badge></td>
                      <td>
                        <div className="cell-actions">
                          {c.status === 'pending' && <Button size="sm" icon="check" onClick={() => setStatus(c, 'active', 'Кампанията е одобрена')}>Одобри</Button>}
                          {c.status === 'active' && <Button size="sm" variant="secondary" icon="ban" onClick={() => setStatus(c, 'hidden', 'Кампанията е скрита')}>Скрий</Button>}
                          {c.status === 'hidden' && <Button size="sm" variant="secondary" icon="eye" onClick={() => setStatus(c, 'active', 'Кампанията отново е видима')}>Покажи</Button>}
                          <Button size="sm" variant="danger" icon="trash" onClick={() => remove(c)} aria-label={`Изтрий ${c.title}`}>Изтрий</Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </>
  );
}
