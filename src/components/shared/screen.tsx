import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from '@/components/shared/app-text';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Props = { children: ReactNode; hasTabBar?: boolean };

/** Scrollable page with the A NEW U / GYM & SPA brand line, as in the prototype. */
export function Screen({ children, hasTabBar = true }: Props) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: insets.top + Spacing.three,
          paddingBottom: hasTabBar ? BottomTabInset + insets.bottom : insets.bottom + Spacing.four,
        },
      ]}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.inner}>{children}</View>
    </ScrollView>
  );
}

export function BrandHeader({ right }: { right?: ReactNode }) {
  return (
    <View style={styles.headRow}>
      <Text variant="label" style={{ letterSpacing: 1.3 }}>
        A NEW U  /  GYM &amp; SPA
      </Text>
      {right}
    </View>
  );
}

export function SectionLabel({ children }: { children: string }) {
  return (
    <Text variant="label" style={styles.section}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 20, alignItems: 'center' },
  inner: { width: '100%', maxWidth: MaxContentWidth },
  headRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  section: { marginTop: 22, marginBottom: 7 },
});
