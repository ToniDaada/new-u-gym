import { useRouter } from 'expo-router';
import { CaretRightIcon, DeviceMobileIcon, QrCodeIcon, type Icon as PhosphorIcon } from 'phosphor-react-native';
import { forwardRef, useRef, useImperativeHandle } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Text } from '@/components/shared/app-text';
import { AppBottomSheet, type AppBottomSheetRef } from '@/components/shared/app-bottom-sheet';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

function Option({ icon: Icon, title, subtitle, onPress }: { icon: PhosphorIcon; title: string; subtitle: string; onPress: () => void }) {
  const theme = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.option, { backgroundColor: theme.card, borderColor: theme.border }, pressed && { opacity: 0.7 }]}
    >
      <View style={[styles.iconWrap, { backgroundColor: theme.primarySoft }]}>
        <Icon size={24} color={theme.primary} weight="fill" />
      </View>
      <View style={{ flex: 1 }}>
        <Text variant="strong">{title}</Text>
        <Text variant="small" style={{ marginTop: Spacing.half }}>{subtitle}</Text>
      </View>
      <CaretRightIcon size={16} color={theme.textSecondary} weight="bold" />
    </Pressable>
  );
}

/** "How do you want to check in?" sheet: scan the gym QR or sign in by phone. */
export const CheckInSheet = forwardRef<AppBottomSheetRef>((_, ref) => {
  const router = useRouter();
  const sheet = useRef<AppBottomSheetRef>(null);
  useImperativeHandle(ref, () => ({
    present: () => sheet.current?.present(),
    dismiss: () => sheet.current?.dismiss(),
  }));

  function go(path: '/check-in-scan' | '/check-in') {
    sheet.current?.dismiss();
    router.push(path);
  }

  return (
    <AppBottomSheet ref={sheet} title="Check in">
      <Text variant="heading" style={{ marginBottom: Spacing.one }}>How do you want to check in?</Text>
      <Text variant="small" style={{ marginBottom: Spacing.three }}>Pick whichever is quicker right now.</Text>
      <Option icon={QrCodeIcon} title="Use phone scanner" subtitle="Scan the QR code at the gym entrance" onPress={() => go('/check-in-scan')} />
      <Option icon={DeviceMobileIcon} title="Sign in with phone number" subtitle="Enter your member phone number" onPress={() => go('/check-in')} />
    </AppBottomSheet>
  );
});
CheckInSheet.displayName = 'CheckInSheet';

const styles = StyleSheet.create({
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three - 2,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: Radius.lg,
    borderCurve: 'continuous',
    padding: Spacing.three,
    marginBottom: Spacing.three - 4,
  },
  iconWrap: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
});
