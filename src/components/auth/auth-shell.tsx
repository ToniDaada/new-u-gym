import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from '@/components/shared/app-text';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Props = { title: string; subtitle: string; children: ReactNode; footer: ReactNode };

/** Shared layout for login and sign up: brand line, heading, form, footer link. */
export function AuthShell({ title, subtitle, children, footer }: Props) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: theme.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + Spacing.four, paddingBottom: insets.bottom + Spacing.four },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.inner}>
          <Text variant="label" style={{ letterSpacing: 1.3 }}>A NEW U  /  GYM &amp; SPA</Text>
          <Text variant="title" style={{ marginTop: Spacing.four }}>{title}</Text>
          <Text variant="small" style={{ marginTop: Spacing.one, marginBottom: Spacing.five }}>{subtitle}</Text>
          {children}
          <View style={styles.footer}>{footer}</View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, paddingHorizontal: Spacing.four - 4, alignItems: 'center' },
  inner: { width: '100%', maxWidth: MaxContentWidth },
  footer: { flexDirection: 'row', justifyContent: 'center', gap: Spacing.one + 2, marginTop: Spacing.one },
});
