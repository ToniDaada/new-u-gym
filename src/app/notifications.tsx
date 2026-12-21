import { useRouter } from 'expo-router';
import {
  BellSimpleSlashIcon,
  CaretLeftIcon,
  CheckCircleIcon,
  CreditCardIcon,
  FireIcon,
  MegaphoneIcon,
  ReceiptIcon,
  type Icon as PhosphorIcon,
} from 'phosphor-react-native';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Text } from '@/components/shared/app-text';
import { BrandHeader, Screen, SectionLabel } from '@/components/shared/screen';
import { Fonts, FontSizes, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useNotificationsStore } from '@/stores/notifications-store';
import type { AppNotification, NotificationKind } from '@/types/notification';

const KIND_ICON: Record<NotificationKind, { Icon: PhosphorIcon; tone: 'primary' | 'success' | 'warning' }> = {
  membership: { Icon: CreditCardIcon, tone: 'warning' },
  'check-in': { Icon: CheckCircleIcon, tone: 'success' },
  streak: { Icon: FireIcon, tone: 'warning' },
  payment: { Icon: ReceiptIcon, tone: 'primary' },
  gym: { Icon: MegaphoneIcon, tone: 'primary' },
};

function timeAgo(iso: string) {
  const mins = Math.max(1, Math.round((Date.now() - new Date(iso).getTime()) / 60_000));
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.round(hrs / 24);
  return days === 1 ? 'Yesterday' : `${days}d ago`;
}

function isToday(iso: string) {
  return new Date(iso).toDateString() === new Date().toDateString();
}

export default function NotificationsScreen() {
  const router = useRouter();
  const theme = useTheme();
  const { items, readIds, markRead, markAllRead } = useNotificationsStore();
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const unread = items.filter((n) => !readIds.includes(n.id)).length;
  const visible = useMemo(
    () => items.filter((n) => filter === 'all' || !readIds.includes(n.id)),
    [items, readIds, filter],
  );
  const today = visible.filter((n) => isToday(n.createdAt));
  const earlier = visible.filter((n) => !isToday(n.createdAt));

  function renderItem(n: AppNotification) {
    const { Icon, tone } = KIND_ICON[n.kind];
    const isUnread = !readIds.includes(n.id);
    const toneColor = theme[tone];
    return (
      <Pressable
        key={n.id}
        onPress={() => markRead(n.id)}
        style={[styles.item, { backgroundColor: isUnread ? theme.primarySoft : theme.card, borderColor: theme.border }]}
      >
        <View style={[styles.iconWrap, { backgroundColor: theme.background }]}>
          <Icon size={22} color={toneColor} weight="fill" />
        </View>
        <View style={{ flex: 1 }}>
          <View style={styles.titleRow}>
            <Text variant="strong" style={{ flex: 1 }}>{n.title}</Text>
            {isUnread ? <View style={[styles.dot, { backgroundColor: theme.primary }]} /> : null}
          </View>
          <Text variant="small" color="textSecondary" style={{ marginTop: Spacing.half, lineHeight: 18 }}>{n.body}</Text>
          <Text variant="small" style={{ marginTop: Spacing.one + 2, fontSize: FontSizes.size11 }}>{timeAgo(n.createdAt)}</Text>
        </View>
      </Pressable>
    );
  }

  return (
    <Screen hasTabBar={false}>
      <BrandHeader />
      <View style={styles.titleBar}>
        <Pressable accessibilityLabel="Back" onPress={() => router.back()} style={[styles.back, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <CaretLeftIcon size={18} color={theme.text} weight="bold" />
        </Pressable>
        <Text variant="title" style={{ flex: 1 }}>Notifications</Text>
        {unread > 0 ? (
          <Pressable onPress={markAllRead} hitSlop={8}>
            <Text style={{ fontFamily: Fonts.bold, fontSize: FontSizes.size12, color: theme.primary }}>Mark all read</Text>
          </Pressable>
        ) : null}
      </View>

      <View style={styles.filters}>
        {(['all', 'unread'] as const).map((f) => {
          const on = f === filter;
          return (
            <Pressable key={f} onPress={() => setFilter(f)} style={[styles.chip, { backgroundColor: on ? theme.primary : theme.card, borderColor: on ? theme.primary : theme.border }]}>
              <Text style={{ fontFamily: Fonts.bold, fontSize: FontSizes.size12, color: on ? theme.onPrimary : theme.textSecondary }}>
                {f === 'all' ? 'All' : `Unread${unread ? ` (${unread})` : ''}`}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {visible.length === 0 ? (
        <View style={styles.empty}>
          <BellSimpleSlashIcon size={44} color={theme.textSecondary} weight="fill" />
          <Text variant="strong" style={{ marginTop: Spacing.three }}>You’re all caught up</Text>
          <Text variant="small">No unread notifications.</Text>
        </View>
      ) : (
        <>
          {today.length > 0 ? <SectionLabel>TODAY</SectionLabel> : null}
          {today.map(renderItem)}
          {earlier.length > 0 ? <SectionLabel>EARLIER</SectionLabel> : null}
          {earlier.map(renderItem)}
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  titleBar: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three - 4, marginTop: Spacing.three + 4 },
  back: { width: 38, height: 38, borderRadius: 14, borderWidth: StyleSheet.hairlineWidth, alignItems: 'center', justifyContent: 'center' },
  filters: { flexDirection: 'row', gap: Spacing.two, marginTop: Spacing.three, marginBottom: Spacing.one },
  chip: { paddingHorizontal: Spacing.three, paddingVertical: Spacing.two, borderRadius: Radius.pill, borderWidth: StyleSheet.hairlineWidth },
  item: { flexDirection: 'row', gap: Spacing.three - 4, borderWidth: StyleSheet.hairlineWidth, borderRadius: Radius.lg, borderCurve: 'continuous', padding: Spacing.three, marginBottom: Spacing.two + 2 },
  iconWrap: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two },
  dot: { width: 8, height: 8, borderRadius: 4 },
  empty: { alignItems: 'center', paddingVertical: Spacing.six },
});
