import { Link } from 'expo-router';
import { useState } from 'react';

import { login } from '@/api/auth';
import { AuthField } from '@/components/auth/auth-field';
import { AuthShell } from '@/components/auth/auth-shell';
import { Text } from '@/components/shared/app-text';
import { PrimaryButton } from '@/components/shared/primary-button';
import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useAuthStore } from '@/stores/auth-store';

export default function LoginScreen() {
  const theme = useTheme();
  const setSession = useAuthStore((s) => s.setSession);
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ phone?: string; password?: string; form?: string }>({});
  const [busy, setBusy] = useState(false);

  async function submit() {
    const digits = phone.replace(/\D/g, '');
    const next: typeof errors = {};
    if (digits.length < 9) next.phone = 'Enter your phone number without the first 0.';
    if (password.length < 6) next.password = 'Password must be at least 6 characters.';
    setErrors(next);
    if (Object.keys(next).length) return;

    setBusy(true);
    try {
      await setSession(await login(digits, password));
    } catch (e) {
      setErrors({ form: e instanceof Error ? e.message : 'Something went wrong. Try again.' });
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to check in and manage your membership"
      footer={
        <>
          <Text variant="small">New to A New U?</Text>
          <Link href="/sign-up">
            <Text variant="small" style={{ color: theme.primary, fontFamily: Fonts.bold }}>Create an account</Text>
          </Link>
        </>
      }
    >
      <AuthField
        label="PHONE NUMBER"
        prefix="+234"
        value={phone}
        onChangeText={setPhone}
        keyboardType="number-pad"
        maxLength={10}
        placeholder="8012345678"
        autoComplete="tel"
        error={errors.phone}
      />
      <AuthField
        label="PASSWORD"
        secure
        value={password}
        onChangeText={setPassword}
        placeholder="Your password"
        autoCapitalize="none"
        autoComplete="current-password"
        error={errors.password}
        onSubmitEditing={submit}
      />
      {errors.form ? (
        <Text variant="small" color="error" style={{ marginBottom: 12 }}>{errors.form}</Text>
      ) : null}
      <PrimaryButton label={busy ? 'LOGGING IN…' : 'LOG IN'} onPress={submit} disabled={busy} />
    </AuthShell>
  );
}
