import { useRouter } from 'expo-router';
import { CheckIcon } from 'phosphor-react-native';
import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/shared/app-text';
import { Card } from '@/components/shared/card';
import { OccupancyBadge } from '@/components/shared/occupancy-badge';
import { PrimaryButton } from '@/components/shared/primary-button';
import { BrandHeader, Screen } from '@/components/shared/screen';
import { useTheme } from '@/hooks/use-theme';
import { useGymStore } from '@/stores/gym-store';

export default function CheckInSuccessScreen() {
  const router = useRouter();
  const theme = useTheme();
  const occupancy = useGymStore((s) => s.occupancy);
  const at = useGymStore((s) => s.lastCheckInAt);
  const time = at
    ? new Date(at).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
    : '';

  return (
    <Screen hasTabBar={false}>
      <BrandHeader />
      <View style={[styles.mark, { backgroundColor: theme.primary }]}>
        <CheckIcon size={46} color={theme.onPrimary} weight="bold" />
      </View>
      <Text variant="title" style={styles.center}>You’re checked in</Text>
      <Text variant="small" style={[styles.center, { fontSize: 13, marginTop: 5, marginBottom: 24 }]}>
        Welcome to your session · Today, {time}
      </Text>
      <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <Text style={{ fontSize: 31, fontWeight: '800' }}>{occupancy}</Text>
        <View style={{ flex: 1 }}>
          <Text variant="small">people at the gym</Text>
          <OccupancyBadge count={occupancy} />
        </View>
      </Card>
      <PrimaryButton label="DONE" onPress={() => router.dismissAll()} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  mark: {
    height: 88, width: 88, borderRadius: 44, alignItems: 'center',
    justifyContent: 'center', alignSelf: 'center', marginTop: 72, marginBottom: 22,
  },
  center: { textAlign: 'center' },
});
