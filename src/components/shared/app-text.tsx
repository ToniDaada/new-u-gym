import { forwardRef, useMemo, type ComponentRef } from 'react';
import {
  StyleSheet,
  Text as NativeText,
  TextInput as NativeTextInput,
  useWindowDimensions,
  type StyleProp,
  type TextInputProps,
  type TextProps,
  type TextStyle,
} from 'react-native';

import {
  Fonts,
  FontSizes,
  getResponsiveFontSize,
  type ThemeColor,
} from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type TextInstance = ComponentRef<typeof NativeText>;
type TextInputInstance = ComponentRef<typeof NativeTextInput>;

const WEIGHT_TO_FONT: Record<string, string> = {
  '100': Fonts.regular,
  '200': Fonts.regular,
  '300': Fonts.regular,
  '400': Fonts.regular,
  normal: Fonts.regular,
  '500': Fonts.medium,
  '600': Fonts.semibold,
  '700': Fonts.bold,
  bold: Fonts.bold,
  '800': Fonts.extrabold,
  '900': Fonts.black,
};

/**
 * Custom fonts need one family per weight. Map `fontWeight` to the Nugros
 * family and scale numeric sizes for narrow screens (same as Qart's app-text).
 */
export function resolveTextStyle(
  style: StyleProp<TextStyle>,
  width: number,
): StyleProp<TextStyle> {
  const flat = StyleSheet.flatten(style) ?? {};
  const { fontWeight, ...rest } = flat;
  const next: { -readonly [K in keyof TextStyle]: TextStyle[K] } = { ...rest };
  if (!next.fontFamily) {
    next.fontFamily = WEIGHT_TO_FONT[String(fontWeight ?? '400')] ?? Fonts.regular;
  }
  if (typeof next.fontSize === 'number') {
    next.fontSize = getResponsiveFontSize(next.fontSize, width);
  }
  return next;
}

const VARIANTS = {
  title: { fontSize: FontSizes.size27, fontFamily: Fonts.extrabold, letterSpacing: -0.6 },
  greeting: { fontSize: FontSizes.size24, fontFamily: Fonts.extrabold, letterSpacing: -0.7 },
  heading: { fontSize: FontSizes.size18, fontFamily: Fonts.bold, letterSpacing: -0.3 },
  stat: { fontSize: FontSizes.size24, fontFamily: Fonts.extrabold, letterSpacing: -0.5 },
  body: { fontSize: FontSizes.size14, fontFamily: Fonts.regular },
  strong: { fontSize: FontSizes.size14, fontFamily: Fonts.semibold },
  small: { fontSize: FontSizes.size12, fontFamily: Fonts.regular },
  label: { fontSize: FontSizes.size10, fontFamily: Fonts.extrabold, letterSpacing: 1.1 },
} as const;

type Props = TextProps & { variant?: keyof typeof VARIANTS; color?: ThemeColor };

export const Text = forwardRef<TextInstance, Props>(
  ({ variant = 'body', color, style, ...rest }, ref) => {
    const theme = useTheme();
    const { width } = useWindowDimensions();
    const fallback: ThemeColor =
      variant === 'small' || variant === 'label' ? 'textSecondary' : 'text';
    const resolved = useMemo(
      () =>
        resolveTextStyle([VARIANTS[variant], { color: theme[color ?? fallback] }, style], width),
      [variant, theme, color, fallback, style, width],
    );
    return <NativeText {...rest} style={resolved} allowFontScaling={false} ref={ref} />;
  },
);
Text.displayName = 'AppText';

export const TextInput = forwardRef<TextInputInstance, TextInputProps>((props, ref) => {
  const { width } = useWindowDimensions();
  const style = useMemo(
    () => resolveTextStyle(props.style, width),
    [props.style, width],
  );
  return <NativeTextInput {...props} style={style} allowFontScaling={false} ref={ref} />;
});
TextInput.displayName = 'AppTextInput';
