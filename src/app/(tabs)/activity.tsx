import { Text } from '@/components/shared/app-text';
import { BrandHeader, Screen } from '@/components/shared/screen';

export default function ActivityScreen() {
  return (
    <Screen>
      <BrandHeader />
      <Text variant="title" style={{ marginTop: 20 }}>Your activity</Text>
      <Text variant="small" style={{ marginTop: 4 }}>Coming soon</Text>
    </Screen>
  );
}
