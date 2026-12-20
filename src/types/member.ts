export type MembershipStatus = 'active' | 'expired' | 'frozen';

export type Member = {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  status: MembershipStatus;
  planName: string;
  /** ISO date */
  expiresAt: string;
  weeklyGoal: number;
};

export type OccupancyLevel = 'quiet' | 'moderate' | 'busy';
