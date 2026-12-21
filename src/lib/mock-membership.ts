/** Placeholder membership data until the billing API exists. */
export type RenewalPlan = {
  id: 'monthly' | 'quarterly' | 'annual';
  name: string;
  months: number;
  price: number;
  badge?: string;
};

export const RENEWAL_PLANS: RenewalPlan[] = [
  { id: 'monthly', name: 'Monthly', months: 1, price: 25000 },
  { id: 'quarterly', name: 'Quarterly', months: 3, price: 65000, badge: 'Save 13%' },
  { id: 'annual', name: 'Annual', months: 12, price: 220000, badge: 'Best value' },
];

export const MEMBERSHIP = {
  memberId: 'ANU-004821',
  startedAt: '2026-12-01',
  planPrice: 25000,
};

export const BANK_DETAILS = {
  bank: 'Providus Bank',
  accountName: 'A New U Gym & Spa',
  accountNumber: '0012345678',
};

export const PAYMENT_HISTORY = [
  { id: 'p3', date: '2026-12-01', label: 'Monthly membership', amount: 25000 },
  { id: 'p2', date: '2026-11-01', label: 'Monthly membership', amount: 25000 },
  { id: 'p1', date: '2026-10-02', label: 'Monthly membership', amount: 25000 },
];

export function formatNaira(amount: number) {
  return `₦${amount.toLocaleString('en-NG')}`;
}
