export type NotificationKind = 'membership' | 'check-in' | 'streak' | 'payment' | 'gym';

export type AppNotification = {
  id: string;
  kind: NotificationKind;
  title: string;
  body: string;
  /** ISO timestamp */
  createdAt: string;
};
