import Card from '../../components/Card.jsx';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import PageHeader from '../../components/PageHeader.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import { Link } from '../../router.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useData } from '../../context/DataContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { CAMPAIGN_STATUS, getCategory } from '../../data/constants.js';
import { filledSpots } from '../../data/selectors.js';
import { formatDate } from '../../utils/format.js';

export default function OrgCampaigns() {
  const { user } = useAuth();
  const { data, setCampaignStatus, deleteCampaign } = useData();
  const toast = useToast();
  const campaigns = data.campaigns.filter((c) => c.orgId === user.id).sort((a, b) => b.date.localeCompare(a.date));

  const finish = (c) => {
    if (!window.confirm(`Да приключим ли „${c.title}“? Одобрените доброволци ще получат часовете си.`)) return;
    setCampaignStatus(c.id, 'completed');
    toast('Кампанията е приключена, часовете са записани');
  };

  const remove = (c) => {
    if (!window.confirm(`Да изтрием ли „${c.title}“ и всички нейни кандидатури?`)) return;
    deleteCampaign(c.id);
    toast('Кампанията е изтрита');
  };

  return (
    <>
      <PageHeader
        title="Моите кампании"
        subtitle="Нови кампании се публикуват след одобрение от администратор."
        actions={<Button to="/organization/campaigns/new" icon="plus">Нова кампания</Button>}
      />
      <Card padded={false}>
        {campaigns.length === 0 ? (
          <EmptyState icon="flag" title="Още нямате кампании" text="Създайте първата си кампания, за да намерите доброволци." action={<Button to="/organization/campaigns/new">Нова кампания</Button>} />
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr><th>Кампания</th><th>Дата</th><th>Места</th><th>Статус</th><th /></tr>
              </thead>
              <tbody>
                {campaigns.map((c) => {
                  const s = CAMPAIGN_STATUS[c.status];
                  return (
                    <tr key={c.id}>
                      <td>
                        <Link to={`/campaigns/${c.id}`} className="row-user__name">{c.title}</Link>
                        <p className="row-user__sub">{getCategory(c.category).name}, {c.city}</p>
                      </td>
                      <td>{formatDate(c.date, true)}</td>
                      <td>{filledSpots(data, c)} / {c.spots}</td>
                      <td><Badge tone={s.tone}>{s.label}</Badge></td>
                      <td>
                        <div className="cell-actions">
                          {c.status === 'active' && <Button size="sm" variant="secondary" icon="check" onClick={() => finish(c)}>Приключи</Button>}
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
