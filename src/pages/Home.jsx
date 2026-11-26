import Button from '../components/Button.jsx';
import Icon from '../components/Icon.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import CampaignCard from '../components/CampaignCard.jsx';
import { Link } from '../router.jsx';
import { useData } from '../context/DataContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { CATEGORIES, getCategory, homeFor } from '../data/constants.js';
import { filledSpots, hoursOf } from '../data/selectors.js';
import { formatDate, relativeDay, todayISO } from '../utils/format.js';

const steps = [
  { icon: 'user', title: 'Създайте профил', text: 'Регистрирайте се като доброволец или като организация. Отнема по-малко от минута.' },
  { icon: 'search', title: 'Намерете кампания', text: 'Филтрирайте по град, категория и дата и изберете каузата, която ви допада.' },
  { icon: 'check', title: 'Кандидатствайте', text: 'Организацията преглежда кандидатурата и ви отговаря с одобрение или отказ.' },
  { icon: 'award', title: 'Събирайте часове', text: 'След кампанията часовете ви се записват и отключвате значки за постижения.' },
];

export default function Home() {
  const { data } = useData();
  const { user } = useAuth();
  const today = todayISO();

  const upcoming = data.campaigns
    .filter((c) => c.status === 'active' && c.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));
  const featured = upcoming[0];
  const featuredCat = featured && getCategory(featured.category);

  const totalHours = data.users.filter((u) => u.role === 'volunteer').reduce((s, u) => s + hoursOf(data, u.id), 0);
  const volunteers = data.users.filter((u) => u.role === 'volunteer').length;
  const orgs = data.users.filter((u) => u.role === 'organization').length;

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <h1>Времето ви може да промени нечий ден.</h1>
            <p className="hero__lead">
              Volunteer събира кампаниите на организации от цялата страна на едно място. Изберете кауза, кандидатствайте
              и следете отработените си часове.
            </p>
            <div className="hero__cta">
              {user ? (
                <Button to={homeFor(user.role)} size="lg" iconRight="arrow">Към моето табло</Button>
              ) : (
                <>
                  <Button to="/campaigns" size="lg" iconRight="arrow">Разгледай кампаниите</Button>
                  <Button to="/register" size="lg" variant="secondary">Създай профил</Button>
                </>
              )}
            </div>
          </div>

          <div className="hero__visual" aria-hidden={featured ? undefined : 'true'}>
            <div className="hero__panel" />
            {featured && (
              <Link to={`/campaigns/${featured.id}`} className="hero__float hero__float--main">
                <span className={`hero__chip hero__chip--${featured.category}`}>
                  <Icon name={featuredCat.icon} size={18} />
                  {featuredCat.name}
                </span>
                <strong>{featured.title}</strong>
                <span className="hero__meta">
                  <Icon name="calendar" size={15} />
                  {formatDate(featured.date)}, {relativeDay(featured.date)}
                </span>
                <span className="hero__meta">
                  <Icon name="pin" size={15} />
                  {featured.city}
                </span>
                <ProgressBar value={filledSpots(data, featured)} max={featured.spots} label="Заети места" />
                <span className="hero__small">
                  {filledSpots(data, featured)} от {featured.spots} места са заети
                </span>
              </Link>
            )}
            <div className="hero__float hero__float--badge">
              <span className="hero__badge-icon"><Icon name="award" size={20} /></span>
              <div>
                <strong>Нова значка</strong>
                <span>Активен доброволец</span>
              </div>
            </div>
            <div className="hero__float hero__float--ok">
              <Icon name="check" size={18} />
              Кандидатурата ви е одобрена
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Общност в момента ---------- */}
      <section className="pulse" aria-label="Общността в момента">
        <div className="container pulse__grid">
          <div><Icon name="clock" size={22} /><p><strong>{totalHours}</strong> отработени часа</p></div>
          <div><Icon name="users" size={22} /><p><strong>{volunteers}</strong> регистрирани доброволци</p></div>
          <div><Icon name="building" size={22} /><p><strong>{orgs}</strong> организации с кампании</p></div>
        </div>
      </section>

      {/* ---------- Как работи ---------- */}
      <section className="section">
        <div className="container">
          <div className="section__head">
            <h2>Как работи Volunteer</h2>
            <p>От регистрацията до първите отработени часове – в четири стъпки.</p>
          </div>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title} className="step">
                <span className="step__num">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Предстоящи кампании ---------- */}
      <section className="section section--tinted">
        <div className="container">
          <div className="section__head section__head--row">
            <div>
              <h2>Предстоящи кампании</h2>
              <p>Най-близките събития, в които можете да се включите.</p>
            </div>
            <Button to="/campaigns" variant="secondary" iconRight="arrow">Всички кампании</Button>
          </div>
          <div className="grid-cards">
            {upcoming.slice(0, 3).map((c) => (
              <CampaignCard key={c.id} campaign={c} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Категории ---------- */}
      <section className="section">
        <div className="container">
          <div className="section__head">
            <h2>Изберете област, която ви вълнува</h2>
          </div>
          <div className="cats">
            {CATEGORIES.map((c) => {
              const n = upcoming.filter((x) => x.category === c.id).length;
              return (
                <Link key={c.id} to={`/campaigns?category=${c.id}`} className={`cat cat--${c.id}`}>
                  <span className="cat__icon"><Icon name={c.icon} size={24} /></span>
                  <span className="cat__name">{c.name}</span>
                  <span className="cat__count">{n} {n === 1 ? 'кампания' : 'кампании'}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- За кого е ---------- */}
      <section className="section section--tinted">
        <div className="container audience">
          <article className="audience__card">
            <h3>За доброволци</h3>
            <ul>
              <li><Icon name="check" size={18} />Кандидатствайте за кампании с едно натискане</li>
              <li><Icon name="check" size={18} />Следете статуса на всяка кандидатура</li>
              <li><Icon name="check" size={18} />Натрупвайте часове и отключвайте значки</li>
            </ul>
            <Button to="/register" variant="secondary">Стани доброволец</Button>
          </article>
          <article className="audience__card audience__card--dark">
            <h3>За организации</h3>
            <ul>
              <li><Icon name="check" size={18} />Публикувайте кампании и намерете помощници</li>
              <li><Icon name="check" size={18} />Одобрявайте кандидатури от едно място</li>
              <li><Icon name="check" size={18} />Отчитайте часовете на доброволците автоматично</li>
            </ul>
            <Button to="/register" variant="accent">Регистрирай организация</Button>
          </article>
        </div>
      </section>
    </>
  );
}
