/**
 * Colour tokens for A New U. Same shape as the Qart app: a `Palette` of raw
 * scales, then semantic `Colors` per scheme. Values come from the prototype.
 */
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
    10: '#D5EFE0',
    20: '#A8DFC0',
    30: '#78CD9F',
    40: '#45D28A',
    50: '#25A465',
    base: '#16854D',
    60: '#116B3E',
    70: '#0D5230',
    80: '#093A22',
    90: '#052315',
    100: '#02120B',
  },
  orange: { base: '#D98500', 10: '#F7E7CC', 100: '#2B1B00' },
  red: { base: '#DB2929', 10: '#F8D4D4', 100: '#2C0808' },
  neutral: {
    10: '#E5E7EB',
    20: '#B5B9C0',
    30: '#A1A5AE',
    40: '#6B7079',
    50: '#474A52',
    base: '#17191D',
    60: '#303238',
    70: '#1D1F24',
    80: '#17181B',
    90: '#101114',
    100: '#070708',
  },
} as const;

export const Colors = {
  light: {
    text: Palette.neutral.base,
    textSecondary: Palette.neutral[40],
    background: '#F7F7F4',
    card: '#FFFFFF',
    border: Palette.neutral[10],
    primary: Palette.blue.base,
    primarySoft: Palette.blue[10],
    success: Palette.green.base,
    warning: Palette.orange.base,
    error: Palette.red.base,
    onPrimary: '#FFFFFF',
  },
  dark: {
    text: '#F4F5F7',
    textSecondary: Palette.neutral[30],
    background: Palette.neutral[90],
    card: Palette.neutral[70],
    border: Palette.neutral[60],
    primary: '#3670FF',
    primarySoft: '#202B49',
    success: Palette.green[40],
    warning: Palette.orange.base,
    error: Palette.red.base,
    onPrimary: '#FFFFFF',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = {
  regular: undefined, // system font (Inter on web fallback)
  sans: undefined,
} as const;

export const FontSizes = {
  size10: 10,
  size11: 11,
  size12: 12,
  size13: 13,
  size14: 14,
  size16: 16,
  size18: 18,
  size22: 22,
  size24: 24,
  size26: 26,
  size31: 31,
  size46: 46,
} as const;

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

/** Bottom tab bar height; scroll content adds this as clearance. */
export const TabBarHeight = 66;
export const MaxContentWidth = 520;
