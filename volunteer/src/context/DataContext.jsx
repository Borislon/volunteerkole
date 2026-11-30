import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { createSeed } from '../data/seed.js';
import { todayISO } from '../utils/format.js';

/*
 * Демо „база данни“: всичко се пази в localStorage.
 * В реален проект тези функции се заменят с заявки към сървър (REST/GraphQL).
 */
const KEY = 'volunteer.data.v1';
const DataContext = createContext(null);
export const useData = () => useContext(DataContext);

const uid = (prefix) => `${prefix}-${Math.random().toString(36).slice(2, 9)}`;

/* Данни, запазени преди добавянето на чата, нямат съобщения – допълваме ги. */
function normalize(stored) {
  if (!stored.messages) {
    const seed = createSeed();
    stored.messages = seed.messages;
    stored.reads = seed.reads;
  }
  if (!stored.reads) stored.reads = {};
  if (!stored.pins) stored.pins = {};
  if (!stored.cleared) stored.cleared = {};
  return stored;
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return normalize(JSON.parse(raw));
  } catch {
    /* игнорираме повредени данни */
  }
  return createSeed();
}

export function DataProvider({ children }) {
  const [data, setData] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch {
      /* localStorage може да е недостъпен */
    }
  }, [data]);

  // Синхронизация между раздели на браузъра: съобщението се вижда веднага и в другия раздел.
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key !== KEY || !e.newValue) return;
      try {
        setData(normalize(JSON.parse(e.newValue)));
      } catch {
        /* игнорираме повредени данни */
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const registerUser = useCallback(
    ({ name, email, password, role, city }) => {
      const exists = data.users.some((u) => u.email.toLowerCase() === email.toLowerCase());
      if (exists) return { ok: false, error: 'Вече има профил с този имейл.' };
      const user = { id: uid('u'), role, name, email, password, city, bio: '', blocked: false, createdAt: todayISO() };
      setData((d) => ({ ...d, users: [...d.users, user] }));
      return { ok: true, user };
    },
    [data.users],
  );

  const updateUser = useCallback((id, patch) => {
    setData((d) => ({ ...d, users: d.users.map((u) => (u.id === id ? { ...u, ...patch } : u)) }));
  }, []);

  const addCampaign = useCallback((campaign) => {
    const created = { ...campaign, id: uid('c'), joined: 0, status: 'pending', createdAt: todayISO() };
    setData((d) => ({ ...d, campaigns: [created, ...d.campaigns] }));
    return created;
  }, []);

  const setCampaignStatus = useCallback((id, status) => {
    setData((d) => ({
      ...d,
      campaigns: d.campaigns.map((c) => (c.id === id ? { ...c, status } : c)),
      // При приключване одобрените доброволци получават отработените часове.
      applications:
        status === 'completed'
          ? d.applications.map((a) => (a.campaignId === id && a.status === 'approved' ? { ...a, status: 'completed' } : a))
          : d.applications,
    }));
  }, []);

  const deleteCampaign = useCallback((id) => {
    setData((d) => ({
      ...d,
      campaigns: d.campaigns.filter((c) => c.id !== id),
      applications: d.applications.filter((a) => a.campaignId !== id),
    }));
  }, []);

  const apply = useCallback((campaignId, userId, message) => {
    setData((d) => ({
      ...d,
      applications: [
        ...d.applications,
        { id: uid('a'), campaignId, userId, status: 'pending', message, createdAt: todayISO() },
      ],
    }));
  }, []);

  const cancelApplication = useCallback((id) => {
    setData((d) => ({ ...d, applications: d.applications.filter((a) => a.id !== id) }));
  }, []);

  const setApplicationStatus = useCallback((id, status) => {
    setData((d) => ({ ...d, applications: d.applications.map((a) => (a.id === id ? { ...a, status } : a)) }));
  }, []);

  const resetDemo = useCallback(() => setData(createSeed()), []);

  // Закачане/откачане – лично за потребителя.
  const togglePin = useCallback((campaignId, volunteerId, userId) => {
    setData((d) => {
      const key = `${campaignId}|${volunteerId}|${userId}`;
      const pins = { ...d.pins };
      if (pins[key]) delete pins[key];
      else pins[key] = true;
      return { ...d, pins };
    });
  }, []);

  // Изтриване „за мен“: другата страна запазва разговора си, а нови съобщения го връщат в списъка.
  const deleteConversation = useCallback((campaignId, volunteerId, userId) => {
    setData((d) => {
      const thread = (d.messages || []).filter((m) => m.campaignId === campaignId && m.volunteerId === volunteerId);
      if (thread.length === 0) return d;
      const last = thread.reduce((max, m) => (m.createdAt > max ? m.createdAt : max), '');
      const key = `${campaignId}|${volunteerId}|${userId}`;
      const pins = { ...d.pins };
      delete pins[key];
      return { ...d, cleared: { ...d.cleared, [key]: last }, pins };
    });
  }, []);

  const sendMessage = useCallback((campaignId, volunteerId, from, text) => {
    const message = { id: uid('m'), campaignId, volunteerId, from, text, createdAt: new Date().toISOString() };
    setData((d) => ({ ...d, messages: [...(d.messages || []), message] }));
  }, []);

  // Отбелязва разговора като прочетен до даденото време.
  const markRead = useCallback((campaignId, volunteerId, userId, upTo) => {
    setData((d) => {
      const key = `${campaignId}|${volunteerId}|${userId}`;
      if ((d.reads?.[key] || '') >= upTo) return d;
      return { ...d, reads: { ...d.reads, [key]: upTo } };
    });
  }, []);

  const value = useMemo(
    () => ({
      data,
      registerUser,
      updateUser,
      addCampaign,
      setCampaignStatus,
      deleteCampaign,
      apply,
      cancelApplication,
      setApplicationStatus,
      resetDemo,
      sendMessage,
      markRead,
      togglePin,
      deleteConversation,
    }),
    [data, registerUser, updateUser, addCampaign, setCampaignStatus, deleteCampaign, apply, cancelApplication, setApplicationStatus, resetDemo, sendMessage, markRead, togglePin, deleteConversation],
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}
