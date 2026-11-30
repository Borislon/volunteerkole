export const todayISO = () => new Date().toISOString().slice(0, 10);

export function formatDate(iso, withYear = false) {
  if (!iso) return '';
  return new Date(iso + 'T00:00:00').toLocaleDateString('bg-BG', {
    day: 'numeric',
    month: 'long',
    ...(withYear ? { year: 'numeric' } : {}),
  });
}

export function formatDateShort(iso) {
  if (!iso) return '';
  return new Date(iso + 'T00:00:00').toLocaleDateString('bg-BG', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

const sameDay = (a, b) => a.toDateString() === b.toDateString();

export const formatClock = (iso) =>
  new Date(iso).toLocaleTimeString('bg-BG', { hour: '2-digit', minute: '2-digit' });

export function formatDayLabel(iso) {
  const d = new Date(iso);
  const now = new Date();
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (sameDay(d, now)) return 'Днес';
  if (sameDay(d, yesterday)) return 'Вчера';
  return d.toLocaleDateString('bg-BG', { day: 'numeric', month: 'long' });
}

/** Кратък час за списъка с разговори: час днес, „Вчера“ или дата. */
export function formatWhen(iso) {
  const d = new Date(iso);
  if (sameDay(d, new Date())) return formatClock(iso);
  const label = formatDayLabel(iso);
  return label === 'Вчера' ? label : d.toLocaleDateString('bg-BG', { day: '2-digit', month: '2-digit' });
}

export const hoursLabel =(n) => `${n} ${n === 1 ? 'час' : 'часа'}`;

export function initials(name = '') {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
}

export function daysUntil(iso) {
  const diff = new Date(iso + 'T00:00:00') - new Date(todayISO() + 'T00:00:00');
  return Math.round(diff / 86400000);
}

export function relativeDay(iso) {
  const d = daysUntil(iso);
  if (d === 0) return 'днес';
  if (d === 1) return 'утре';
  if (d > 1) return `след ${d} дни`;
  return formatDate(iso);
}
