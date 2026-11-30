import { BADGES } from './constants.js';

export const findCampaign = (data, id) => data.campaigns.find((c) => c.id === id);
export const findUser = (data, id) => data.users.find((u) => u.id === id);

/** Колко места са заети (базовите записани + одобрените/завършените кандидатури). */
export const filledSpots = (data, campaign) =>
  campaign.joined +
  data.applications.filter((a) => a.campaignId === campaign.id && (a.status === 'approved' || a.status === 'completed')).length;

export const hoursOf = (data, userId) =>
  data.applications
    .filter((a) => a.userId === userId && a.status === 'completed')
    .reduce((sum, a) => sum + (findCampaign(data, a.campaignId)?.hours || 0), 0);

export const earnedBadges = (hours) => BADGES.filter((b) => hours >= b.hours);
export const nextBadge = (hours) => BADGES.find((b) => hours < b.hours) || null;

/* ---------- Съобщения ----------
 * Разговорът е уникален за двойката (кампания, доброволец): доброволецът пише
 * на организацията, която е създала кампанията. */
/* Изтриването е „за мен“: пази се до кое съобщение потребителят е изчистил разговора. */
const clearedAt = (data, campaignId, volunteerId, userId) =>
  data.cleared?.[`${campaignId}|${volunteerId}|${userId}`] || '';

export const isPinned = (data, campaignId, volunteerId, userId) =>
  Boolean(data.pins?.[`${campaignId}|${volunteerId}|${userId}`]);

/** Ако е подаден userId, съобщенията, изтрити от този потребител, не се връщат. */
export const threadMessages = (data, campaignId, volunteerId, userId) =>
  (data.messages || [])
    .filter(
      (m) =>
        m.campaignId === campaignId &&
        m.volunteerId === volunteerId &&
        (!userId || m.createdAt > clearedAt(data, campaignId, volunteerId, userId)),
    )
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));

export function unreadCount(data, campaignId, volunteerId, userId) {
  const lastRead = data.reads?.[`${campaignId}|${volunteerId}|${userId}`] || '';
  return threadMessages(data, campaignId, volunteerId, userId).filter((m) => m.from !== userId && m.createdAt > lastRead).length;
}

/** Дали читателят е отворил разговора след това съобщение (за отметките „прочетено“). */
export const isReadBy = (data, campaignId, volunteerId, readerId, createdAt) =>
  (data.reads?.[`${campaignId}|${volunteerId}|${readerId}`] || '') >= createdAt;

/** Всички разговори на потребителя, най-новите първи. */
export function conversationsFor(data, user) {
  const latest = new Map();
  for (const m of data.messages || []) {
    const campaign = findCampaign(data, m.campaignId);
    if (!campaign) continue;
    const mine = user.role === 'volunteer' ? m.volunteerId === user.id : campaign.orgId === user.id;
    if (!mine) continue;
    if (m.createdAt <= clearedAt(data, m.campaignId, m.volunteerId, user.id)) continue; // изтрито от потребителя
    const key = `${m.campaignId}|${m.volunteerId}`;
    const cur = latest.get(key);
    if (!cur || m.createdAt > cur.last.createdAt) {
      latest.set(key, { key, campaign, volunteerId: m.volunteerId, last: m });
    }
  }
  return [...latest.values()]
    .map((c) => ({
      ...c,
      unread: unreadCount(data, c.campaign.id, c.volunteerId, user.id),
      pinned: isPinned(data, c.campaign.id, c.volunteerId, user.id),
    }))
    // Закачените са най-горе, във всяка група най-новите са първи.
    .sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.last.createdAt.localeCompare(a.last.createdAt));
}

export const totalUnread = (data, user) => conversationsFor(data, user).reduce((sum, c) => sum + c.unread, 0);

export const applicationOf =(data, campaignId, userId) =>
  data.applications.find((a) => a.campaignId === campaignId && a.userId === userId);
