import * as LocalAuthentication from 'expo-local-authentication';
import { useEffect, useState } from 'react';
import { Platform } from 'react-native';

export type BiometricKind = 'face' | 'fingerprint' | 'iris' | 'none';
export type BiometricInfo = { available: boolean; kind: BiometricKind; label: string };

const NONE: BiometricInfo = { available: false, kind: 'none', label: 'Biometrics' };

export async function getBiometricInfo(): Promise<BiometricInfo> {
  if (Platform.OS === 'web') return NONE;
  const [hasHardware, enrolled, types] = await Promise.all([
    LocalAuthentication.hasHardwareAsync(),
    LocalAuthentication.isEnrolledAsync(),
    LocalAuthentication.supportedAuthenticationTypesAsync(),
  ]);
  if (!hasHardware || !enrolled) return NONE;

  const T = LocalAuthentication.AuthenticationType;
  const ios = Platform.OS === 'ios';
  if (types.includes(T.FACIAL_RECOGNITION)) {
    return { available: true, kind: 'face', label: ios ? 'Face ID' : 'Face unlock' };
  }
  if (types.includes(T.FINGERPRINT)) {
    return { available: true, kind: 'fingerprint', label: ios ? 'Touch ID' : 'Fingerprint' };
  }
  if (types.includes(T.IRIS)) return { available: true, kind: 'iris', label: 'Iris scan' };
  return NONE;
}

/** Resolves true only when the user passes the system biometric prompt. */
export async function authenticate(reason: string) {
  const result = await LocalAuthentication.authenticateAsync({
    promptMessage: reason,
    cancelLabel: 'Cancel',
  });
  return result.success;
}

export function useBiometrics() {
  const [info, setInfo] = useState<BiometricInfo>(NONE);
  useEffect(() => {
    let alive = true;
    getBiometricInfo().then((i) => alive && setInfo(i)).catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  return info;
}
