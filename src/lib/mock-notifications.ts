import type { AppNotification } from '@/types/notification';

const ago = (minutes: number) => new Date(Date.now() - minutes * 60_000).toISOString();

/** Placeholder feed until push/notification endpoints exist. */
export const MOCK_NOTIFICATIONS: AppNotification[] = [
  { id: 'n1', kind: 'membership', title: 'Membership expiring soon', body: 'Your monthly plan ends in 11 days. Renew at reception or by bank transfer.', createdAt: ago(25) },
  { id: 'n2', kind: 'check-in', title: 'You’re checked in', body: 'Welcome to your session. Enjoy your workout!', createdAt: ago(190) },
  { id: 'n3', kind: 'streak', title: '2 week streak', body: 'You hit your weekly goal two weeks running. Keep it going.', createdAt: ago(60 * 22) },
  { id: 'n4', kind: 'gym', title: 'Spa hours extended', body: 'The spa is open until 9 PM on Fridays through January.', createdAt: ago(60 * 30) },
  { id: 'n5', kind: 'payment', title: 'Payment confirmed', body: 'We received ₦25,000 for your monthly membership.', createdAt: ago(60 * 24 * 20) },
  { id: 'n6', kind: 'gym', title: 'New year, new classes', body: 'HIIT and mobility classes start 4 January. Ask reception to book a spot.', createdAt: ago(60 * 24 * 24) },
];
