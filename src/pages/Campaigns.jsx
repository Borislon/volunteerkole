import { useEffect, useMemo, useState } from 'react';
import Icon from '../components/Icon.jsx';
import PageHeader from '../components/PageHeader.jsx';
import CampaignCard from '../components/CampaignCard.jsx';
import EmptyState from '../components/EmptyState.jsx';
import Button from '../components/Button.jsx';
import { useRouter } from '../router.jsx';
import { useData } from '../context/DataContext.jsx';
import { CATEGORIES, CITIES } from '../data/constants.js';
import { filledSpots, findUser } from '../data/selectors.js';

export default function Campaigns() {
  const { data } = useData();
  const { query } = useRouter();
  const [text, setText] = useState('');
  const [category, setCategory] = useState(query.get('category') || 'all');
  const [city, setCity] = useState('all');
  const [sort, setSort] = useState('date');

  const queryCategory = query.get('category');
  useEffect(() => {
    setCategory(queryCategory || 'all');
  }, [queryCategory]);

  const results = useMemo(() => {
    const t = text.trim().toLowerCase();
    const list = data.campaigns.filter((c) => {
      if (c.status !== 'active') return false;
      if (category !== 'all' && c.category !== category) return false;
      if (city !== 'all' && c.city !== city) return false;
      if (t) {
        const org = findUser(data, c.orgId)?.name || '';
        if (!(c.title + ' ' + c.description + ' ' + org).toLowerCase().includes(t)) return false;
      }
      return true;
    });
    list.sort((a, b) => {
      if (sort === 'spots') return b.spots - filledSpots(data, b) - (a.spots - filledSpots(data, a));
      if (sort === 'newest') return b.createdAt.localeCompare(a.createdAt);
      return a.date.localeCompare(b.date);
    });
    return list;
  }, [data, text, category, city, sort]);

  const reset = () => {
    setText('');
    setCategory('all');
    setCity('all');
  };

  return (
    <div className="container page">
      <PageHeader title="Кампании" subtitle="Намерете кауза, която ви вдъхновява, и се включете още тази седмица." />

      <div className="filters">
        <div className="filters__search">
          <Icon name="search" size={18} />
          <input
            className="input"
            type="search"
            placeholder="Търсене по заглавие, описание или организация"
            aria-label="Търсене"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>
        <select className="input" aria-label="Град" value={city} onChange={(e) => setCity(e.target.value)}>
          <option value="all">Всички градове</option>
          {CITIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select className="input" aria-label="Подреждане" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="date">Най-скоро</option>
          <option value="newest">Най-нови</option>
          <option value="spots">Най-много свободни места</option>
        </select>
      </div>

      <div className="chips" role="group" aria-label="Категории">
        <button type="button" className={'chip' + (category === 'all' ? ' is-active' : '')} onClick={() => setCategory('all')}>
          Всички
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            className={'chip' + (category === c.id ? ' is-active' : '')}
            aria-pressed={category === c.id}
            onClick={() => setCategory(c.id)}
          >
            <Icon name={c.icon} size={16} />
            {c.name}
          </button>
        ))}
      </div>

      <p className="results-count" aria-live="polite">
        {results.length} {results.length === 1 ? 'намерена кампания' : 'намерени кампании'}
      </p>

      {results.length > 0 ? (
        <div className="grid-cards">
          {results.map((c) => (
            <CampaignCard key={c.id} campaign={c} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon="search"
          title="Няма кампании по тези критерии"
          text="Опитайте с друга категория или град, или изчистете филтрите."
          action={<Button variant="secondary" onClick={reset}>Изчисти филтрите</Button>}
        />
      )}
    </div>
  );
}
