export const CATEGORIES = [
  { id: 'environment', name: 'Околна среда', icon: 'leaf' },
  { id: 'education', name: 'Образование', icon: 'book' },
  { id: 'social', name: 'Социални грижи', icon: 'care' },
  { id: 'animals', name: 'Животни', icon: 'paw' },
  { id: 'health', name: 'Здраве', icon: 'health' },
  { id: 'culture', name: 'Култура', icon: 'spark' },
];

export const getCategory = (id) => CATEGORIES.find((c) => c.id === id) || CATEGORIES[0];

export const CITIES = ['София', 'Пловдив', 'Варна', 'Бургас', 'Русе', 'Стара Загора'];

export const ROLES = {
  volunteer: { label: 'Доброволец', home: '/volunteer' },
  organization: { label: 'Организация', home: '/organization' },
  admin: { label: 'Администратор', home: '/admin' },
};

export const homeFor = (role) => ROLES[role]?.home || '/';

export const CAMPAIGN_STATUS = {
  active: { label: 'Активна', tone: 'green' },
  pending: { label: 'Чака одобрение', tone: 'amber' },
  completed: { label: 'Приключила', tone: 'neutral' },
  hidden: { label: 'Скрита', tone: 'red' },
};

export const APPLICATION_STATUS = {
  pending: { label: 'Чака отговор', tone: 'amber' },
  approved: { label: 'Одобрена', tone: 'green' },
  rejected: { label: 'Отказана', tone: 'red' },
  completed: { label: 'Завършена', tone: 'navy' },
};

export const BADGES = [
  { id: 'b1', name: 'Първа стъпка', hours: 10, icon: 'leaf' },
  { id: 'b2', name: 'Активен доброволец', hours: 25, icon: 'heart' },
  { id: 'b3', name: 'Опора на общността', hours: 50, icon: 'users' },
  { id: 'b4', name: 'Легенда', hours: 100, icon: 'award' },
];

export const DEMO_ACCOUNTS = [
  { role: 'volunteer', label: 'Доброволец', email: 'maria@volunteer.bg', password: 'vol123' },
  { role: 'organization', label: 'Организация', email: 'zelen@volunteer.bg', password: 'org123' },
  { role: 'admin', label: 'Администратор', email: 'admin@volunteer.bg', password: 'admin123' },
];
