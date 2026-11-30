import Card from './Card.jsx';
import Icon from './Icon.jsx';
import Badge from './Badge.jsx';
import ProgressBar from './ProgressBar.jsx';
import { Link } from '../router.jsx';
import { useData } from '../context/DataContext.jsx';
import { getCategory } from '../data/constants.js';
import { filledSpots, findUser } from '../data/selectors.js';
import { formatDate, hoursLabel, relativeDay, daysUntil } from '../utils/format.js';
import './CampaignCard.css';

export default function CampaignCard({ campaign }) {
  const { data } = useData();
  const cat = getCategory(campaign.category);
  const org = findUser(data, campaign.orgId);
  const filled = filledSpots(data, campaign);
  const left = Math.max(0, campaign.spots - filled);
  const upcoming = daysUntil(campaign.date) >= 0;

  return (
    <Card as="article" hover padded={false} className="ccard">
      <div className={`ccard__top ccard__top--${cat.id}`}>
        <span className="ccard__icon"><Icon name={cat.icon} size={20} /></span>
        <span className="ccard__cat">{cat.name}</span>
        {upcoming && <Badge tone="navy">{relativeDay(campaign.date)}</Badge>}
      </div>
      <div className="ccard__body">
        <h3 className="ccard__title">
          <Link to={`/campaigns/${campaign.id}`}>{campaign.title}</Link>
        </h3>
        <p className="ccard__org">{org?.name}</p>

        <ul className="ccard__meta">
          <li><Icon name="calendar" size={16} />{formatDate(campaign.date)}</li>
          <li><Icon name="pin" size={16} />{campaign.city}</li>
          <li><Icon name="clock" size={16} />{hoursLabel(campaign.hours)}</li>
        </ul>

        <div className="ccard__spots">
          <ProgressBar value={filled} max={campaign.spots} label="Заети места" />
          <p>{left > 0 ? `${left} свободни места` : 'Няма свободни места'}</p>
        </div>
      </div>
    </Card>
  );
}
