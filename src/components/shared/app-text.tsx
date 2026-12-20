import { Text as RNText, type TextProps } from 'react-native';

import { FontSizes, type ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const VARIANTS = {
  title: { fontSize: FontSizes.size26, fontWeight: '800', letterSpacing: -0.6 },
  greeting: { fontSize: FontSizes.size24, fontWeight: '800', letterSpacing: -0.7 },
  stat: { fontSize: FontSizes.size24, fontWeight: '800', letterSpacing: -0.5 },
  body: { fontSize: FontSizes.size14, fontWeight: '400' },
  strong: { fontSize: FontSizes.size14, fontWeight: '700' },
  small: { fontSize: FontSizes.size12, fontWeight: '400' },
  label: { fontSize: FontSizes.size10, fontWeight: '800', letterSpacing: 1.1 },
} as const;

type Props = TextProps & { variant?: keyof typeof VARIANTS; color?: ThemeColor };

export function Text({ variant = 'body', color, style, ...rest }: Props) {
  const theme = useTheme();
  const fallback: ThemeColor =
    variant === 'small' || variant === 'label' ? 'textSecondary' : 'text';
  return (
    <RNText
      style={[VARIANTS[variant], { color: theme[color ?? fallback] }, style]}
      {...rest}
    />
  );
}
