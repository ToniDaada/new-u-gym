import { Alert } from 'react-native';

import { Text } from '@/components/shared/app-text';
import { Card } from '@/components/shared/card';
import { PrimaryButton } from '@/components/shared/primary-button';
import { BrandHeader, Screen, SectionLabel } from '@/components/shared/screen';
import { daysUntil, formatDate, MOCK_MEMBER } from '@/lib/mock-member';

export default function PlanScreen() {
  const member = MOCK_MEMBER;
  return (
    <Screen>
      <BrandHeader />
      <Text variant="title" style={{ marginTop: 20, marginBottom: 5 }}>Your membership</Text>
      <Text variant="small" style={{ fontSize: 13, marginBottom: 24 }}>Plan and renewal details</Text>

      <Card>
        <Text variant="label" color="success">● ACTIVE PLAN</Text>
        <Text style={{ fontSize: 20, fontWeight: '800', marginTop: 10 }}>{member.planName}</Text>
        <Text variant="small" style={{ marginVertical: 6 }}>Expires {formatDate(member.expiresAt)}</Text>
        <Text variant="strong">{daysUntil(member.expiresAt)} days remaining</Text>
      </Card>

      <SectionLabel>RENEW BY BANK TRANSFER</SectionLabel>
      <Card>
        <Text>
          Transfer to the gym’s account, then show your receipt at reception so staff can update your membership.
        </Text>
      </Card>
      <PrimaryButton
        label="ASK RECEPTION ABOUT RENEWAL"
        onPress={() =>
          Alert.alert('Renewal', 'Ask the front desk for current bank details and renewal confirmation.')
        }
      />
    </Screen>
  );
}
