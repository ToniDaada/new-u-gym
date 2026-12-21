import * as Clipboard from 'expo-clipboard';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import {
  CheckCircleIcon,
  CopyIcon,
  ReceiptIcon,
  SealCheckIcon,
} from 'phosphor-react-native';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';
import QRCode from 'react-native-qrcode-svg';

import { Text } from '@/components/shared/app-text';
import { Card } from '@/components/shared/card';
import { PrimaryButton } from '@/components/shared/primary-button';
import { BrandHeader, Screen, SectionLabel } from '@/components/shared/screen';
import { Fonts, FontSizes, Palette, Radius, Spacing } from '@/constants/theme';
import { useMember } from '@/hooks/use-member';
import { useTheme } from '@/hooks/use-theme';
import { daysUntil, formatDate } from '@/lib/mock-member';
import {
  BANK_DETAILS,
  formatNaira,
  MEMBERSHIP,
  PAYMENT_HISTORY,
  RENEWAL_PLANS,
  type RenewalPlan,
} from '@/lib/mock-membership';

const DAY_MS = 86_400_000;

function DetailRow({ label, value, last }: { label: string; value: string; last?: boolean }) {
  const theme = useTheme();
  return (
    <View style={[styles.detailRow, !last && { borderBottomColor: theme.border, borderBottomWidth: StyleSheet.hairlineWidth }]}>
      <Text variant="small">{label}</Text>
      <Text variant="strong">{value}</Text>
    </View>
  );
}

export default function PlanScreen() {
  const theme = useTheme();
  const member = useMember();
  const [selected, setSelected] = useState<RenewalPlan['id']>('monthly');
  const [copied, setCopied] = useState(false);

  const daysLeft = daysUntil(member.expiresAt);
  const total = Math.max(
    1,
    Math.round((new Date(member.expiresAt).getTime() - new Date(MEMBERSHIP.startedAt).getTime()) / DAY_MS),
  );
  const progress = Math.min(1, Math.max(0, (total - daysLeft) / total));
  const plan = RENEWAL_PLANS.find((p) => p.id === selected)!;

  async function copyAccount() {
    await Clipboard.setStringAsync(BANK_DETAILS.accountNumber);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <Screen>
      <BrandHeader />
      <Text variant="title" style={{ marginTop: Spacing.three + 4 }}>Your membership</Text>
      <Text variant="small" style={{ marginTop: Spacing.one, marginBottom: Spacing.four }}>
        Plan, renewal and payments
      </Text>

      {/* Member pass */}
      <LinearGradient
        colors={[Palette.blue[70], Palette.blue.base]}
        start={{ x: 0, y: 1 }}
        end={{ x: 1, y: 0 }}
        style={styles.pass}
      >
        <View style={styles.passTop}>
          <Text style={styles.passBrand}>A NEW U  /  GYM &amp; SPA</Text>
          <View style={styles.activePill}>
            <SealCheckIcon size={14} color={Palette.green[40]} weight="fill" />
            <Text style={styles.activeText}>ACTIVE</Text>
          </View>
        </View>
        <View style={styles.passBody}>
          <View style={{ flex: 1 }}>
            <Text style={styles.passName}>{member.firstName} {member.lastName}</Text>
            <Text style={styles.passPlan}>{member.planName}</Text>
            <Text style={styles.passMeta}>ID  {MEMBERSHIP.memberId}</Text>
            <Text style={styles.passMeta}>Valid to  {formatDate(member.expiresAt)}</Text>
          </View>
          <View style={styles.qr}>
            <QRCode value={MEMBERSHIP.memberId} size={78} />
          </View>
        </View>
      </LinearGradient>

      {/* Time remaining */}
      <Card>
        <View style={styles.between}>
          <Text variant="label">TIME REMAINING</Text>
          <Text variant="small">{Math.round(progress * 100)}% used</Text>
        </View>
        <Text variant="stat" style={{ marginTop: Spacing.two + 2 }}>{daysLeft} days left</Text>
        <View style={[styles.track, { backgroundColor: theme.border }]}>
          <View style={[styles.fill, { width: `${progress * 100}%`, backgroundColor: daysLeft <= 7 ? theme.warning : theme.primary }]} />
        </View>
        <View style={styles.between}>
          <Text variant="small">{formatDate(MEMBERSHIP.startedAt)}</Text>
          <Text variant="small">{formatDate(member.expiresAt)}</Text>
        </View>
      </Card>

      {/* Details */}
      <SectionLabel>PLAN DETAILS</SectionLabel>
      <Card style={{ paddingVertical: Spacing.one }}>
        <DetailRow label="Plan" value={member.planName} />
        <DetailRow label="Price" value={`${formatNaira(MEMBERSHIP.planPrice)} / month`} />
        <DetailRow label="Member since" value={formatDate(MEMBERSHIP.startedAt)} />
        <DetailRow label="Member ID" value={MEMBERSHIP.memberId} last />
      </Card>

      {/* Renew */}
      <SectionLabel>RENEW YOUR PLAN</SectionLabel>
      {RENEWAL_PLANS.map((p) => {
        const on = p.id === selected;
        return (
          <Pressable
            key={p.id}
            onPress={() => setSelected(p.id)}
            style={[
              styles.planOption,
              { backgroundColor: theme.card, borderColor: on ? theme.primary : theme.border },
              on && { backgroundColor: theme.primarySoft },
            ]}
          >
            <View style={[styles.radio, { borderColor: on ? theme.primary : theme.textSecondary }]}>
              {on ? <View style={[styles.radioDot, { backgroundColor: theme.primary }]} /> : null}
            </View>
            <View style={{ flex: 1 }}>
              <Text variant="strong">{p.name}</Text>
              <Text variant="small">{p.months === 1 ? '1 month' : `${p.months} months`}</Text>
            </View>
            {p.badge ? (
              <View style={[styles.badge, { backgroundColor: theme.successSoft }]}>
                <Text style={{ fontFamily: Fonts.bold, fontSize: FontSizes.size10, color: theme.success }}>{p.badge}</Text>
              </View>
            ) : null}
            <Text variant="strong">{formatNaira(p.price)}</Text>
          </Pressable>
        );
      })}

      {/* Bank transfer */}
      <SectionLabel>PAY BY BANK TRANSFER</SectionLabel>
      <Card>
        <Text variant="small">Transfer {formatNaira(plan.price)} to</Text>
        <Text variant="strong" style={{ marginTop: Spacing.one }}>{BANK_DETAILS.bank}</Text>
        <Text variant="small">{BANK_DETAILS.accountName}</Text>
        <View style={[styles.account, { backgroundColor: theme.background, borderColor: theme.border }]}>
          <Text style={{ fontFamily: Fonts.extrabold, fontSize: FontSizes.size22, letterSpacing: 2 }}>
            {BANK_DETAILS.accountNumber}
          </Text>
          <Pressable onPress={copyAccount} style={styles.copy} hitSlop={8}>
            {copied ? (
              <CheckCircleIcon size={20} color={theme.success} weight="fill" />
            ) : (
              <CopyIcon size={20} color={theme.primary} weight="fill" />
            )}
            <Text variant="small" color={copied ? 'success' : 'primary'} style={{ fontFamily: Fonts.bold }}>
              {copied ? 'Copied' : 'Copy'}
            </Text>
          </Pressable>
        </View>
        {['Make the transfer from your bank app.', 'Show your receipt at reception.', 'Staff update your membership on the spot.'].map((step, i) => (
          <View key={step} style={styles.step}>
            <View style={[styles.stepNum, { backgroundColor: theme.primarySoft }]}>
              <Text style={{ fontFamily: Fonts.extrabold, fontSize: FontSizes.size11, color: theme.primary }}>{i + 1}</Text>
            </View>
            <Text variant="small" color="text" style={{ flex: 1 }}>{step}</Text>
          </View>
        ))}
      </Card>
      <PrimaryButton
        label="I’VE PAID, NOTIFY RECEPTION"
        icon={<ReceiptIcon size={20} color={theme.onPrimary} weight="fill" />}
        onPress={() => Alert.alert('Reception notified', 'Show your transfer receipt at the front desk to finish renewal.')}
      />

      {/* History */}
      <SectionLabel>PAYMENT HISTORY</SectionLabel>
      <Card style={{ paddingVertical: Spacing.one }}>
        {PAYMENT_HISTORY.map((p, i) => (
          <View
            key={p.id}
            style={[styles.detailRow, i < PAYMENT_HISTORY.length - 1 && { borderBottomColor: theme.border, borderBottomWidth: StyleSheet.hairlineWidth }]}
          >
            <View>
              <Text variant="strong">{p.label}</Text>
              <Text variant="small">{formatDate(p.date)}</Text>
            </View>
            <Text variant="strong">{formatNaira(p.amount)}</Text>
          </View>
        ))}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  between: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  pass: { borderRadius: Radius.lg + 4, borderCurve: 'continuous', padding: Spacing.four - 4, gap: Spacing.four },
  passTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  passBrand: { color: 'rgba(255,255,255,0.8)', fontFamily: Fonts.extrabold, fontSize: FontSizes.size10, letterSpacing: 1.3 },
  activePill: { flexDirection: 'row', alignItems: 'center', gap: Spacing.one, backgroundColor: 'rgba(255,255,255,0.16)', paddingHorizontal: Spacing.two + 2, paddingVertical: Spacing.one + 1, borderRadius: Radius.pill },
  activeText: { color: '#FFFFFF', fontFamily: Fonts.extrabold, fontSize: FontSizes.size10, letterSpacing: 1 },
  passBody: { flexDirection: 'row', alignItems: 'flex-end', gap: Spacing.three },
  passName: { color: '#FFFFFF', fontFamily: Fonts.extrabold, fontSize: FontSizes.size22, letterSpacing: -0.4 },
  passPlan: { color: 'rgba(255,255,255,0.85)', fontFamily: Fonts.medium, fontSize: FontSizes.size14, marginTop: Spacing.half, marginBottom: Spacing.three },
  passMeta: { color: 'rgba(255,255,255,0.7)', fontFamily: Fonts.medium, fontSize: FontSizes.size12, marginTop: Spacing.half },
  qr: { backgroundColor: '#FFFFFF', padding: Spacing.two, borderRadius: Radius.sm },
  track: { height: 7, borderRadius: 9, marginTop: Spacing.three - 4, marginBottom: Spacing.two + 2, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 9 },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: Spacing.three - 2 },
  planOption: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three - 4, borderWidth: 1.5, borderRadius: Radius.md, borderCurve: 'continuous', padding: Spacing.three, marginBottom: Spacing.two + 2 },
  radio: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  radioDot: { width: 10, height: 10, borderRadius: 5 },
  badge: { paddingHorizontal: Spacing.two, paddingVertical: Spacing.half + 1, borderRadius: Radius.pill },
  account: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderWidth: 1, borderRadius: Radius.md - 2, padding: Spacing.three, marginVertical: Spacing.three },
  copy: { alignItems: 'center', gap: Spacing.half },
  step: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three - 4, marginTop: Spacing.two + 2 },
  stepNum: { width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
});
