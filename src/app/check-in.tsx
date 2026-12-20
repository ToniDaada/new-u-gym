import { Text } from '@/components/shared/app-text';
import { BrandHeader, Screen } from '@/components/shared/screen';

export default function CheckInScreen() {
  return (
    <Screen hasTabBar={false}>
      <BrandHeader />
      <Text variant="title" style={{ marginTop: 20 }}>Gym check-in</Text>
      <Text variant="small" style={{ marginTop: 4 }}>Coming soon</Text>
    </Screen>
  );
}
