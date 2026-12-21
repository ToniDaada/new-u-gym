import { FingerprintIcon, ScanSmileyIcon } from 'phosphor-react-native';
import { useCallback, useEffect, useRef } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from '@/components/shared/app-text';
import { PrimaryButton } from '@/components/shared/primary-button';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { authenticate, useBiometrics } from '@/lib/biometrics';
import { useAuthStore } from '@/stores/auth-store';

/** Shown when a signed-in member opens the app with biometric unlock enabled. */
export default function LockScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const bio = useBiometrics();
  const user = useAuthStore((s) => s.user);
  const unlock = useAuthStore((s) => s.unlock);
  const signOut = useAuthStore((s) => s.signOut);
  const prompted = useRef(false);

  const prompt = useCallback(async () => {
    if (await authenticate('Unlock A New U')) unlock();
  }, [unlock]);

  // Prompt once automatically when the screen appears and biometrics are ready.
  useEffect(() => {
    if (bio.available && !prompted.current) {
      prompted.current = true;
      prompt();
    }
  }, [bio.available, prompt]);

  const Icon = bio.kind === 'fingerprint' ? FingerprintIcon : ScanSmileyIcon;

  return (
    <View style={[styles.root, { backgroundColor: theme.background, paddingTop: insets.top, paddingBottom: insets.bottom + Spacing.four }]}>
      <View style={styles.center}>
        <View style={[styles.iconWrap, { backgroundColor: theme.primarySoft }]}>
          <Icon size={44} color={theme.primary} weight="fill" />
        </View>
        <Text variant="title" style={{ marginTop: Spacing.four, textAlign: 'center' }}>
          Welcome back{user ? `, ${user.firstName}` : ''}
        </Text>
        <Text variant="small" style={{ marginTop: Spacing.two, textAlign: 'center' }}>
          {bio.available ? `Use ${bio.label} to unlock your membership.` : 'Biometrics are unavailable on this device. Log in again to continue.'}
        </Text>
      </View>
      <View style={styles.actions}>
        {bio.available ? <PrimaryButton label={`UNLOCK WITH ${bio.label.toUpperCase()}`} onPress={prompt} /> : null}
        <Pressable onPress={() => signOut()} style={{ alignItems: 'center' }}>
          <Text variant="strong" color="textSecondary">Log out</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, paddingHorizontal: Spacing.four - 4 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: Spacing.three },
  iconWrap: { width: 96, height: 96, borderRadius: Radius.pill, alignItems: 'center', justifyContent: 'center' },
  actions: { gap: Spacing.three },
});
