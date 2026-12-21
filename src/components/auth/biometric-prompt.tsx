import { useEffect } from 'react';
import { Alert } from 'react-native';

import { authenticate, useBiometrics } from '@/lib/biometrics';
import { useAuthStore } from '@/stores/auth-store';

/** Offers to turn on biometric unlock once, right after the first login. */
export function BiometricPrompt() {
  const bio = useBiometrics();
  const prompted = useAuthStore((s) => s.biometricPrompted);
  const setPrompted = useAuthStore((s) => s.setBiometricPrompted);
  const setEnabled = useAuthStore((s) => s.setBiometricEnabled);

  useEffect(() => {
    if (!bio.available || prompted) return;
    setPrompted();
    Alert.alert(`Enable ${bio.label}?`, `Unlock A New U quickly next time using ${bio.label}.`, [
      { text: 'Not now', style: 'cancel' },
      {
        text: 'Enable',
        onPress: async () => {
          if (await authenticate(`Enable ${bio.label}`)) setEnabled(true);
        },
      },
    ]);
  }, [bio, prompted, setPrompted, setEnabled]);

  return null;
}
