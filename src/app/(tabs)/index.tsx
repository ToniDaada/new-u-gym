import { BellSimpleIcon, FireIcon, QrCodeIcon } from 'phosphor-react-native';
import { useRouter } from 'expo-router';
import { useRef } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { CheckInSheet } from '@/components/check-in/check-in-sheet';
import { Text } from '@/components/shared/app-text';
import type { AppBottomSheetRef } from '@/components/shared/app-bottom-sheet';
import { Card } from '@/components/shared/card';
import { OccupancyBadge } from '@/components/shared/occupancy-badge';
import { PrimaryButton } from '@/components/shared/primary-button';
import { BrandHeader, Screen, SectionLabel } from '@/components/shared/screen';
import { Radius } from '@/constants/theme';
import { useMember } from '@/hooks/use-member';
import { useTheme } from '@/hooks/use-theme';
import { daysUntil, formatDate } from '@/lib/mock-member';
import { useGymStore } from '@/stores/gym-store';
import { useUnreadCount } from '@/stores/notifications-store';
import { useSettingsStore } from '@/stores/settings-store';

const WEEK = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const VISITED_DAYS = [0, 2, 4]; // TODO: derive from real visit history

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
}

export default function HomeScreen() {
  const router = useRouter();
  const unread = useUnreadCount();
  const sheetRef = useRef<AppBottomSheetRef>(null);
  const theme = useTheme();
  const occupancy = useGymStore((s) => s.occupancy);
  const goal = useSettingsStore((s) => s.weeklyGoal);
  const member = useMember();
  const visits = VISITED_DAYS.length;
  const days = daysUntil(member.expiresAt);

  return (
    <Screen>
      <BrandHeader
        right={
          <Pressable
            accessibilityLabel="Notifications"
            onPress={() => router.push('/notifications')}
            style={[styles.iconBtn, { backgroundColor: theme.card }]}
          >
            <BellSimpleIcon size={20} color={theme.text} weight="fill" />
            {unread > 0 ? (
              <View style={[styles.badge, { backgroundColor: theme.error, borderColor: theme.card }]}>
                <Text style={styles.badgeText}>{unread}</Text>
              </View>
            ) : null}
          </Pressable>
        }
      />
      <Text variant="greeting" style={{ marginTop: 18, marginBottom: 4 }}>
        {greeting()}, {member.firstName}
      </Text>
      <Text variant="small" style={{ marginBottom: 20, fontSize: 13 }}>
        Your membership at A New U
      </Text>

      <Card>
        <View style={styles.row}>
          <Text variant="label">MEMBERSHIP</Text>
          <Text variant="label" color="success">● ACTIVE</Text>
        </View>
        <Text variant="stat" style={{ marginTop: 10, marginBottom: 4 }}>
          {days} days left
        </Text>
        <Text variant="small">Expires {formatDate(member.expiresAt)}</Text>
      </Card>

      <PrimaryButton
        label="CHECK IN"
        icon={<QrCodeIcon size={20} color={theme.onPrimary} weight="fill" />}
        onPress={() => sheetRef.current?.present()}
      />

      <SectionLabel>YOUR WEEK</SectionLabel>
      <View style={styles.rowBaseline}>
        <Text style={{ fontSize: 22, fontWeight: '800' }}>
          {visits} of {goal} visits
        </Text>
        <View style={styles.streak}>
          <FireIcon size={14} color={theme.warning} weight="fill" />
          <Text variant="small" style={{ fontWeight: '700' }}>2 week streak</Text>
        </View>
      </View>
      <View style={[styles.track, { backgroundColor: theme.border }]}>
        <View
          style={[
            styles.fill,
            { backgroundColor: theme.primary, width: `${Math.min(100, (visits / goal) * 100)}%` },
          ]}
        />
      </View>
      <View style={styles.weekRow}>
        {WEEK.map((d, i) => (
          <View key={i} style={styles.dayCol}>
            <Text variant="small" style={{ fontSize: 11 }}>{d}</Text>
            <View
              style={[
                styles.dot,
                { backgroundColor: VISITED_DAYS.includes(i) ? theme.primary : theme.border },
              ]}
            />
          </View>
        ))}
      </View>

      <SectionLabel>CURRENT GYM CROWD</SectionLabel>
      <Card style={styles.crowd}>
        <Text style={{ fontSize: 31, fontWeight: '800' }}>{occupancy}</Text>
        <View style={{ flex: 1 }}>
          <Text variant="small">people at the gym</Text>
          <OccupancyBadge count={occupancy} />
        </View>
      </Card>

      <SectionLabel>YOUR ACTIVITY</SectionLabel>
      <Card style={styles.crowd}>
        <Text style={{ fontSize: 16, fontWeight: '800' }}>12</Text>
        <Text variant="small">visits this month</Text>
      </Card>
      <CheckInSheet ref={sheetRef} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rowBaseline: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  iconBtn: { width: 38, height: 38, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  badge: { position: 'absolute', top: -4, right: -4, minWidth: 18, height: 18, borderRadius: 9, borderWidth: 2, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3 },
  badgeText: { color: '#FFFFFF', fontSize: 10, fontWeight: '800' },
  streak: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  track: { height: 7, borderRadius: 9, marginTop: 12, marginBottom: 11, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 9 },
  weekRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 10 },
  dayCol: { alignItems: 'center', gap: 6 },
  dot: { width: 8, height: 8, borderRadius: Radius.pill },
  crowd: { flexDirection: 'row', alignItems: 'center', gap: 12 },
});
