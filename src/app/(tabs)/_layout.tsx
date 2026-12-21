import AppTabs from '@/components/app-tabs';
import { BiometricPrompt } from '@/components/auth/biometric-prompt';

export default function TabsLayout() {
  return (
    <>
      <AppTabs />
      <BiometricPrompt />
    </>
  );
}
