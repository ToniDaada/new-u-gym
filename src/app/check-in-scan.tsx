import { CameraView, useCameraPermissions } from 'expo-camera';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { CameraSlashIcon, XIcon } from 'phosphor-react-native';
import { useRef } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from '@/components/shared/app-text';
import { PrimaryButton } from '@/components/shared/primary-button';
import { Palette, Radius, Spacing } from '@/constants/theme';
import { useGymStore } from '@/stores/gym-store';

const FRAME = 240;

export default function CheckInScanScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [permission, requestPermission] = useCameraPermissions();
  const checkIn = useGymStore((s) => s.checkIn);
  const handled = useRef(false);

  function onScanned() {
    if (handled.current) return;
    handled.current = true;
    // TODO: validate the payload against the gym's check-in QR once the API exists.
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    checkIn();
    router.replace('/check-in-success');
  }

  const close = (
    <Pressable accessibilityLabel="Close" onPress={() => router.back()} style={[styles.close, { top: insets.top + Spacing.three }]}>
      <XIcon size={20} color="#FFFFFF" weight="bold" />
    </Pressable>
  );

  if (!permission?.granted) {
    return (
      <View style={styles.center}>
        {close}
        <CameraSlashIcon size={48} color={Palette.neutral[20]} weight="fill" />
        <Text style={styles.title}>Camera access needed</Text>
        <Text style={styles.sub}>
          {permission === null ? 'Checking permission…' : 'Allow the camera so you can scan the QR code at the gym entrance.'}
        </Text>
        {permission && permission.canAskAgain ? (
          <View style={{ alignSelf: 'stretch', marginTop: Spacing.four }}>
            <PrimaryButton label="ALLOW CAMERA" onPress={requestPermission} />
          </View>
        ) : null}
        <Pressable onPress={() => router.replace('/check-in')}>
          <Text style={styles.link}>Sign in with phone number instead</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.fill}>
      <CameraView
        style={StyleSheet.absoluteFill}
        facing="back"
        barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
        onBarcodeScanned={onScanned}
      />
      <View style={styles.overlay} pointerEvents="none">
        <View style={styles.frame}>
          {(['tl', 'tr', 'bl', 'br'] as const).map((c) => (
            <View key={c} style={[styles.corner, styles[c]]} />
          ))}
        </View>
        <Text style={styles.title}>Scan the gym QR code</Text>
        <Text style={styles.sub}>Point your camera at the code at the entrance</Text>
      </View>
      {close}
      <Pressable style={[styles.bottom, { bottom: insets.bottom + Spacing.four }]} onPress={() => router.replace('/check-in')}>
        <Text style={styles.link}>Sign in with phone number instead</Text>
      </Pressable>
    </View>
  );
}

const C = 28;
const W = 4;
const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: '#000000' },
  center: { flex: 1, backgroundColor: Palette.neutral[100], alignItems: 'center', justifyContent: 'center', padding: Spacing.five, gap: Spacing.two },
  overlay: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, alignItems: 'center', justifyContent: 'center', gap: Spacing.two },
  frame: { width: FRAME, height: FRAME, marginBottom: Spacing.four },
  corner: { position: 'absolute', width: C, height: C, borderColor: '#FFFFFF' },
  tl: { top: 0, left: 0, borderTopWidth: W, borderLeftWidth: W, borderTopLeftRadius: Radius.sm },
  tr: { top: 0, right: 0, borderTopWidth: W, borderRightWidth: W, borderTopRightRadius: Radius.sm },
  bl: { bottom: 0, left: 0, borderBottomWidth: W, borderLeftWidth: W, borderBottomLeftRadius: Radius.sm },
  br: { bottom: 0, right: 0, borderBottomWidth: W, borderRightWidth: W, borderBottomRightRadius: Radius.sm },
  title: { color: '#FFFFFF', fontSize: 20, fontWeight: '800', textAlign: 'center' },
  sub: { color: Palette.neutral[20], fontSize: 13, textAlign: 'center' },
  link: { color: '#FFFFFF', fontSize: 14, fontWeight: '700', textDecorationLine: 'underline', marginTop: Spacing.three },
  close: { position: 'absolute', right: Spacing.three, width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'center', zIndex: 5 },
  bottom: { position: 'absolute', alignSelf: 'center' },
});
