import type { Member, OccupancyLevel } from '@/types/member';

/** Placeholder until the real API is wired through `src/api`. */
export const MOCK_MEMBER: Member = {
  id: 'm_001',
  firstName: 'Toni',
  lastName: 'Daada',
  phone: '8012345678',
  status: 'active',
  planName: 'Monthly membership',
  expiresAt: '2027-01-01',
  weeklyGoal: 4,
};

export function occupancyLevel(count: number): OccupancyLevel {
  if (count < 40) return 'quiet';
  if (count < 70) return 'moderate';
  return 'busy';
}

export function daysUntil(isoDate: string, now = new Date()) {
  const ms = new Date(isoDate).getTime() - now.getTime();
  return Math.max(0, Math.ceil(ms / 86_400_000));
}

export function formatDate(isoDate: string) {
  return new Date(isoDate).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
