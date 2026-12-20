import { useColorScheme } from 'react-native';

import { Colors } from '@/constants/theme';
import { useSettingsStore } from '@/stores/settings-store';

export function useScheme(): 'light' | 'dark' {
  const system = useColorScheme();
  const preference = useSettingsStore((s) => s.theme);
  if (preference === 'system') return system === 'dark' ? 'dark' : 'light';
  return preference;
}

export function useTheme() {
  return Colors[useScheme()];
}
