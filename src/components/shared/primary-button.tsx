import * as Haptics from 'expo-haptics';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { Text } from '@/components/shared/app-text';
import { FontSizes, Fonts, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Props = {
  label: string;
  onPress: () => void;
  icon?: ReactNode;
  disabled?: boolean;
  variant?: 'solid' | 'soft';
};

export function PrimaryButton({ label, onPress, icon, disabled, variant = 'solid' }: Props) {
  const theme = useTheme();
  const soft = variant === 'soft';
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress();
      }}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: soft ? theme.primarySoft : theme.primary, opacity: disabled ? 0.5 : 1 },
        pressed && { transform: [{ scale: 0.99 }] },
      ]}
    >
      {icon}
      <Text
        style={{
          fontFamily: Fonts.extrabold,
          fontSize: FontSizes.size14,
          letterSpacing: 0.4,
          color: soft ? theme.primary : theme.onPrimary,
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two + 2,
    paddingVertical: Spacing.three + 1,
    paddingHorizontal: Spacing.three,
    borderRadius: Radius.md,
    borderCurve: 'continuous',
    marginTop: Spacing.one,
    marginBottom: Spacing.four - 3,
  },
});
