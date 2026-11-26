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

export const applicationOf = (data, campaignId, userId) =>
  data.applications.find((a) => a.campaignId === campaignId && a.userId === userId);
