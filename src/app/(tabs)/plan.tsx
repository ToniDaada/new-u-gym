import { Text } from '@/components/shared/app-text';
import { BrandHeader, Screen } from '@/components/shared/screen';

export default function PlanScreen() {
  return (
    <Screen>
      <BrandHeader />
      <Text variant="title" style={{ marginTop: 20 }}>Your membership</Text>
      <Text variant="small" style={{ marginTop: 4 }}>Coming soon</Text>
    </Screen>
  );
}
