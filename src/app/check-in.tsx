import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, TextInput, View } from 'react-native';

import { Text } from '@/components/shared/app-text';
import { Card } from '@/components/shared/card';
import { OccupancyBadge } from '@/components/shared/occupancy-badge';
import { PrimaryButton } from '@/components/shared/primary-button';
import { BrandHeader, Screen } from '@/components/shared/screen';
import { Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useGymStore } from '@/stores/gym-store';

export default function CheckInScreen() {
  const router = useRouter();
  const theme = useTheme();
  const [phone, setPhone] = useState('');
  const occupancy = useGymStore((s) => s.occupancy);
  const checkIn = useGymStore((s) => s.checkIn);

  function confirm() {
    if (phone.replace(/\D/g, '').length < 9) {
      Alert.alert('Check-in', 'Enter your member phone number without the first 0.');
      return;
    }
    checkIn();
    router.replace('/check-in-success');
  }

  return (
    <Screen hasTabBar={false}>
      <BrandHeader />
      <Text variant="title" style={{ marginTop: 20, marginBottom: 5 }}>Gym check-in</Text>
      <Text variant="small" style={{ fontSize: 13, marginBottom: 24 }}>
        Scan the table QR to check in
      </Text>
      <Card>
        <Text>A New U Gym &amp; Spa</Text>
      </Card>

      <Text variant="label" style={{ marginTop: 36, marginBottom: 8 }}>
        MEMBER PHONE NUMBER
      </Text>
      <TextInput
        value={phone}
        onChangeText={setPhone}
        keyboardType="number-pad"
        maxLength={10}
        placeholder="Enter number without the first 0"
        placeholderTextColor={theme.textSecondary}
        style={[styles.input, { backgroundColor: theme.card, borderColor: theme.border, color: theme.text }]}
      />
      <Text variant="small" style={styles.hint}>
        Use the same number you enter on the gym’s current check-in page.
      </Text>

      <PrimaryButton label="CONFIRM CHECK-IN" onPress={confirm} />

      <Card>
        <Text variant="strong">{occupancy} people are at the gym</Text>
        <View><OccupancyBadge count={occupancy} /></View>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  input: { padding: 17, borderWidth: 1, borderRadius: Radius.md - 2, fontSize: 14 },
  hint: { lineHeight: 18, marginTop: 10, marginBottom: 36, marginHorizontal: 2 },
});
