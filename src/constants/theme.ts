/**
 * Design tokens, shared with the Qart app: neutral palette, Nugros font
 * family, 1.05 responsive type scale and 4-pt spacing. Brand accent is the
 * gym's blue.
 */
import { Platform } from 'react-native';

export const Palette = {
  blue: {
    10: '#E9EEFF',
    20: '#C9D6FF',
    30: '#A2B8FF',
    40: '#6F8DFB',
    50: '#3F63F2',
    base: '#1748ED',
    60: '#1239BE',
    70: '#0E2B94',
    80: '#0A1F6B',
    90: '#061344',
    100: '#030A26',
  },
  green: {
    10: '#CFE5DE',
    20: '#AED4C8',
    30: '#86BEAC',
    40: '#5EA890',
    50: '#359375',
    base: '#0D7D59',
    60: '#0B684A',
    70: '#09533B',
    80: '#073F2D',
    90: '#042A1E',
    100: '#031912',
  },
  orange: {
    10: '#F7E7CC',
    20: '#F2D6AA',
    30: '#ECC280',
    40: '#E6AE55',
    50: '#DF992A',
    base: '#D98500',
    60: '#B56F00',
    70: '#915900',
    80: '#6D4300',
    90: '#482C00',
    100: '#2B1B00',
  },
  red: {
    10: '#F8D4D4',
    20: '#F3B8B8',
    30: '#ED9494',
    40: '#E77070',
    50: '#E14D4D',
    base: '#DB2929',
    60: '#B72222',
    70: '#921B1B',
    80: '#6E1515',
    90: '#490E0E',
    100: '#2C0808',
  },
  neutral: {
    10: '#D3D3D3',
    20: '#B5B5B5',
    30: '#919191',
    40: '#6C6C6C',
    50: '#474747',
    base: '#222222',
    60: '#1C1C1C',
    70: '#171717',
    80: '#111111',
    90: '#0B0B0B',
    100: '#070707',
  },
} as const;

export const Colors = {
  light: {
    text: Palette.neutral.base,
    textSecondary: Palette.neutral[40],
    background: '#FFFFFF',
    card: '#FAFAFA',
    cardSelected: '#F5F5F5',
    border: '#F0F0F0',
    primary: Palette.blue.base,
    primarySoft: Palette.blue[10],
    success: Palette.green.base,
    successSoft: '#E4F2EC',
    warning: Palette.orange.base,
    error: Palette.red.base,
    onPrimary: '#FFFFFF',
  },
  dark: {
    text: '#FFFFFF',
    textSecondary: Palette.neutral[20],
    background: Palette.neutral[100],
    card: Palette.neutral[80],
    cardSelected: Palette.neutral[60],
    border: Palette.neutral[60],
    primary: '#3670FF',
    primarySoft: '#202B49',
    success: '#45D28A',
    successSoft: '#10281D',
    warning: Palette.orange.base,
    error: Palette.red.base,
    onPrimary: '#FFFFFF',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

/** Nugros weights are registered in `app/_layout.tsx`. */
export const Fonts = {
  regular: 'Nugros-Regular',
  medium: 'Nugros-Medium',
  semibold: 'Nugros-SemiBold',
  bold: 'Nugros-Bold',
  extrabold: 'Nugros-ExtraBold',
  black: 'Nugros-Black',
  sans: 'Nugros-Regular',
  mono: Platform.select({ ios: 'ui-monospace', default: 'monospace' }),
} as const;

const BaseFontSizes = {
  size9: 9,
  size10: 10,
  size11: 11,
  size12: 12,
  size13: 13,
  size14: 14,
  size15: 15,
  size16: 16,
  size18: 18,
  size20: 20,
  size22: 22,
  size24: 24,
  size27: 27,
  size28: 28,
  size30: 30,
  size32: 32,
  size42: 42,
  size48: 48,
} as const;

/** Raise the complete type scale from this single value. */
export const FONT_SIZE_SCALE = 1.05;
const TYPOGRAPHY_REFERENCE_WIDTH = 375;

export function getResponsiveFontScale(width: number) {
  return Math.max(
    1,
    FONT_SIZE_SCALE * Math.min(1, Math.max(0, width) / TYPOGRAPHY_REFERENCE_WIDTH),
  );
}

/** Convert a size from the shared 5% scale to the current screen width. */
export function getResponsiveFontSize(fontSize: number, width: number) {
  return Number(
    (fontSize * (getResponsiveFontScale(width) / FONT_SIZE_SCALE)).toFixed(1),
  );
}

export const FontSizes = Object.fromEntries(
  Object.entries(BaseFontSizes).map(([token, value]) => [
    token,
    Number((value * FONT_SIZE_SCALE).toFixed(1)),
  ]),
) as { [Token in keyof typeof BaseFontSizes]: number };

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const Radius = { sm: 12, md: 16, lg: 20, pill: 999 } as const;

/** Matches the floating tab pill height in `app-tabs`. */
export const FloatingTabBarHeight = 78;

/** Scroll clearance under floating tab pages (bar + gap + breathing room). */
export const BottomTabInset = FloatingTabBarHeight + Spacing.three + Spacing.four;
export const MaxContentWidth = 520;
