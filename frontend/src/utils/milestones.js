import { MILESTONES } from '@/data/growth';

const toItem = ([iso, title, text], now) => ({
  iso, title, text, days: Math.ceil((new Date(iso + 'T10:00:00') - now) / 864e5),
});

/** All milestones still ahead, soonest first, each with days left. */
export function getUpcomingMilestones(now = new Date()) {
  return MILESTONES.filter(([iso]) => new Date(iso + 'T10:00:00') > now).map((m) => toItem(m, now));
}

/** Next upcoming milestone with days left, or null when all are done. */
export function getNextMilestone(now = new Date()) {
  return getUpcomingMilestones(now)[0] || null;
}

/** "Today", "Tomorrow", "In 5 days" or, from two weeks on, "In 8 weeks". */
export function daysLabel(days) {
  if (days <= 0) return 'Today';
  if (days === 1) return 'Tomorrow';
  if (days < 14) return `In ${days} days`;
  return `In ${Math.round(days / 7)} weeks`;
}
