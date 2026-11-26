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

export const hoursLabel = (n) => `${n} ${n === 1 ? 'час' : 'часа'}`;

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
