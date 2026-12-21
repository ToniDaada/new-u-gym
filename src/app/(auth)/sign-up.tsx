import { Link } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { signUp } from '@/api/auth';
import { AuthField } from '@/components/auth/auth-field';
import { AuthShell } from '@/components/auth/auth-shell';
import { Text } from '@/components/shared/app-text';
import { PrimaryButton } from '@/components/shared/primary-button';
import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useAuthStore } from '@/stores/auth-store';

type Errors = Partial<Record<'firstName' | 'lastName' | 'phone' | 'password' | 'confirm' | 'form', string>>;

export default function SignUpScreen() {
  const theme = useTheme();
  const setSession = useAuthStore((s) => s.setSession);
  const [form, setForm] = useState({ firstName: '', lastName: '', phone: '', password: '', confirm: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const set = (key: keyof typeof form) => (value: string) => setForm((f) => ({ ...f, [key]: value }));

  async function submit() {
    const digits = form.phone.replace(/\D/g, '');
    const next: Errors = {};
    if (!form.firstName.trim()) next.firstName = 'Enter your first name.';
    if (!form.lastName.trim()) next.lastName = 'Enter your last name.';
    if (digits.length < 9) next.phone = 'Enter your phone number without the first 0.';
    if (form.password.length < 6) next.password = 'Use at least 6 characters.';
    if (form.confirm !== form.password) next.confirm = 'Passwords do not match.';
    setErrors(next);
    if (Object.keys(next).length) return;

    setBusy(true);
    try {
      await setSession(
        await signUp({ firstName: form.firstName.trim(), lastName: form.lastName.trim(), phone: digits, password: form.password }),
      );
    } catch (e) {
      setErrors({ form: e instanceof Error ? e.message : 'Something went wrong. Try again.' });
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthShell
      title="Create your account"
      subtitle="Use the phone number registered with the gym"
      footer={
        <>
          <Text variant="small">Already a member?</Text>
          <Link href="/login">
            <Text variant="small" style={{ color: theme.primary, fontFamily: Fonts.bold }}>Log in</Text>
          </Link>
        </>
      }
    >
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <View style={{ flex: 1 }}>
          <AuthField label="FIRST NAME" value={form.firstName} onChangeText={set('firstName')} autoCapitalize="words" autoComplete="given-name" error={errors.firstName} />
        </View>
        <View style={{ flex: 1 }}>
          <AuthField label="LAST NAME" value={form.lastName} onChangeText={set('lastName')} autoCapitalize="words" autoComplete="family-name" error={errors.lastName} />
        </View>
      </View>
      <AuthField label="PHONE NUMBER" prefix="+234" value={form.phone} onChangeText={set('phone')} keyboardType="number-pad" maxLength={10} placeholder="8012345678" autoComplete="tel" error={errors.phone} />
      <AuthField label="PASSWORD" secure value={form.password} onChangeText={set('password')} placeholder="At least 6 characters" autoCapitalize="none" autoComplete="new-password" error={errors.password} />
      <AuthField label="CONFIRM PASSWORD" secure value={form.confirm} onChangeText={set('confirm')} placeholder="Repeat your password" autoCapitalize="none" autoComplete="new-password" error={errors.confirm} onSubmitEditing={submit} />
      {errors.form ? <Text variant="small" color="error" style={{ marginBottom: 12 }}>{errors.form}</Text> : null}
      <PrimaryButton label={busy ? 'CREATING ACCOUNT…' : 'SIGN UP'} onPress={submit} disabled={busy} />
    </AuthShell>
  );
}
