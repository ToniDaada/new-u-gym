import {
  BarbellIcon,
  CaretRightIcon,
  SignOutIcon,
  SmileyIcon,
  SmileyMehIcon,
  SmileySadIcon,
  SmileyWinkIcon,
  type Icon as PhosphorIcon,
} from 'phosphor-react-native';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Switch, View } from 'react-native';

import { Text } from '@/components/shared/app-text';
import { Card } from '@/components/shared/card';
import { BrandHeader, Screen } from '@/components/shared/screen';
import { Radius } from '@/constants/theme';
import { authenticate, useBiometrics } from '@/lib/biometrics';
import { useMember } from '@/hooks/use-member';
import { useTheme } from '@/hooks/use-theme';
import { useAuthStore } from '@/stores/auth-store';
import { useSettingsStore, type ThemePreference } from '@/stores/settings-store';

const GOALS = [3, 4, 5];
const THEMES: { value: ThemePreference; label: string }[] = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];
const MOODS: { Icon: PhosphorIcon; label: string }[] = [
  { Icon: SmileyWinkIcon, label: 'Feeling great' },
  { Icon: SmileyIcon, label: 'Feeling good' },
  { Icon: SmileyMehIcon, label: 'Just okay' },
  { Icon: SmileySadIcon, label: 'A bit tired' },
  { Icon: BarbellIcon, label: 'Ready to train' },
];

function Segmented<T extends string | number>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  const theme = useTheme();
  return (
    <View style={[styles.segment, { backgroundColor: theme.background }]}>
      {options.map((o) => {
        const on = o.value === value;
        return (
          <Pressable
            key={String(o.value)}
            onPress={() => onChange(o.value)}
            style={[styles.segItem, on && { backgroundColor: theme.primarySoft }]}
          >
            <Text variant="small" color={on ? 'primary' : 'textSecondary'} style={{ fontWeight: '700' }}>
              {o.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export default function ProfileScreen() {
  const theme = useTheme();
  const { theme: pref, setTheme, weeklyGoal, setWeeklyGoal, notifications, setNotifications } =
    useSettingsStore();
  const [mood, setMood] = useState<number | null>(null);
  const member = useMember();
  const signOut = useAuthStore((s) => s.signOut);
  const bio = useBiometrics();
  const biometricEnabled = useAuthStore((s) => s.biometricEnabled);
  const setBiometricEnabled = useAuthStore((s) => s.setBiometricEnabled);

  async function toggleBiometric(on: boolean) {
    if (!on) return setBiometricEnabled(false);
    if (await authenticate(`Enable ${bio.label}`)) setBiometricEnabled(true);
  }

  function confirmSignOut() {
    Alert.alert('Log out', 'You will need to log in again to check in.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: () => signOut() },
    ]);
  }

  return (
    <Screen>
      <BrandHeader />
      <Text variant="title" style={{ marginTop: 20, marginBottom: 5 }}>Your profile</Text>
      <Text variant="small" style={{ fontSize: 13, marginBottom: 24 }}>Member settings</Text>

      <Card>
        <Text variant="strong">{member.firstName} {member.lastName}</Text>
        <Text variant="small" style={{ marginTop: 4 }}>Your linked phone number · 0{member.phone}</Text>
      </Card>

      <View style={[styles.setting, { borderBottomColor: theme.border }]}>
        <Text>Weekly attendance goal</Text>
        <Segmented
          options={GOALS.map((g) => ({ value: g, label: `${g} visits` }))}
          value={weeklyGoal}
          onChange={setWeeklyGoal}
        />
      </View>

      <View style={[styles.setting, { borderBottomColor: theme.border }]}>
        <Text>Appearance</Text>
        <Segmented options={THEMES} value={pref} onChange={setTheme} />
      </View>

      <Card>
        <Text variant="strong">How are you feeling today?</Text>
        <View style={styles.moods}>
          {MOODS.map((m, i) => (
            <Pressable
              key={m.label}
              accessibilityLabel={m.label}
              onPress={() => setMood(i)}
              style={[
                styles.emoji,
                { backgroundColor: mood === i ? theme.primarySoft : theme.background },
                mood === i && { borderWidth: 2, borderColor: theme.primary },
              ]}
            >
              <m.Icon size={24} color={mood === i ? theme.primary : theme.textSecondary} weight="fill" />
            </Pressable>
          ))}
        </View>
        <Text variant="small" style={{ marginTop: 10 }}>
          {mood === null ? 'Choose a mood' : MOODS[mood].label}
        </Text>
      </Card>

      <View style={[styles.setting, styles.between, { borderBottomColor: theme.border }]}>
        <Text>Notifications</Text>
        <Switch
          value={notifications}
          onValueChange={setNotifications}
          trackColor={{ true: theme.primary }}
        />
      </View>
      {bio.available ? (
        <View style={[styles.setting, styles.between, { borderBottomColor: theme.border }]}>
          <Text>Unlock with {bio.label}</Text>
          <Switch value={biometricEnabled} onValueChange={toggleBiometric} trackColor={{ true: theme.primary }} />
        </View>
      ) : null}
      <View style={[styles.setting, styles.between, { borderBottomColor: theme.border }]}>
        <Text>Help &amp; support</Text>
        <CaretRightIcon size={16} color={theme.textSecondary} weight="bold" />
      </View>
      <Pressable onPress={confirmSignOut} style={[styles.setting, styles.between, { borderBottomColor: theme.border }]}>
        <Text style={{ color: theme.error }}>Log out</Text>
        <SignOutIcon size={18} color={theme.error} weight="bold" />
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  setting: { paddingVertical: 16, borderBottomWidth: StyleSheet.hairlineWidth, gap: 10 },
  between: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  segment: { flexDirection: 'row', borderRadius: Radius.sm, padding: 3 },
  segItem: { flex: 1, alignItems: 'center', paddingVertical: 9, borderRadius: Radius.sm - 3 },
  moods: { flexDirection: 'row', gap: 9, marginTop: 12 },
  emoji: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
});
