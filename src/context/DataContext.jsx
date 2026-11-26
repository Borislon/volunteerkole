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

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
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
    }),
    [data, registerUser, updateUser, addCampaign, setCampaignStatus, deleteCampaign, apply, cancelApplication, setApplicationStatus, resetDemo],
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}
