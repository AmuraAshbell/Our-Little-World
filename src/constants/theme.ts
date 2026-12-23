// Our Little World — design tokens (light mode, MVP).
// Semantic colors reference primitives; add a dark palette later by mapping the semantic layer only.

export const primitive = {
  cream: "#F8F1EA",
  warmWhite: "#FFFCF9",
  dustyPink: "#EBCFD2",
  softRose: "#C98291",
  mutedBurgundy: "#875968",
  softBeige: "#E9DED3",
  warmCharcoal: "#55464A",
  ink: "#2F2226",
  brick: "#A8434F",
  brickText: "#7A2F3A",
  brickTint: "#F6E1DE",
  warmGray: "#726E6B", // measured from the Login mockup placeholder (approximate)
} as const;

export const colors = {
  background: primitive.cream,
  surface: primitive.warmWhite,
  surfaceInset: primitive.cream,
  border: primitive.softBeige,
  heading: primitive.mutedBurgundy,
  text: primitive.warmCharcoal,
  textMuted: primitive.mutedBurgundy,
  placeholder: primitive.warmGray,
  primary: primitive.softRose,
  onPrimary: primitive.ink, // white on softRose is only ~2.9:1, never use it for text
  secondary: primitive.dustyPink,
  onSecondary: primitive.warmCharcoal,
  error: primitive.brick,
  errorText: primitive.brickText,
  errorSurface: primitive.brickTint,
  overlay: "rgba(85, 70, 74, 0.55)",
  skeleton: primitive.softBeige,
} as const;

// Font family names match @expo-google-fonts/dm-sans and @expo-google-fonts/playfair-display.
// React Native needs one family name per weight, so weights are baked into the names.
export const fonts = {
  ui: "DMSans_400Regular",
  uiMedium: "DMSans_500Medium",
  uiBold: "DMSans_700Bold",
  display: "PlayfairDisplay_500Medium",
  displaySemibold: "PlayfairDisplay_600SemiBold",
  displayItalic: "PlayfairDisplay_500Medium_Italic",
} as const;

export const typography = {
  hero: {
    fontFamily: fonts.displaySemibold,
    fontSize: 42,
    lineHeight: 46,
    color: colors.heading,
  },
  h1: {
    fontFamily: fonts.displaySemibold,
    fontSize: 28,
    lineHeight: 34,
    color: colors.heading,
  },
  h2: {
    fontFamily: fonts.displaySemibold,
    fontSize: 24,
    lineHeight: 30,
    color: colors.heading,
  },
  h3: {
    fontFamily: fonts.displaySemibold,
    fontSize: 20,
    lineHeight: 26,
    color: colors.heading,
  },
  quote: {
    fontFamily: fonts.displayItalic,
    fontSize: 18,
    lineHeight: 27,
    color: colors.text,
  },
  body: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 24,
    color: colors.text,
  },
  label: {
    fontFamily: fonts.uiMedium,
    fontSize: 14,
    lineHeight: 20,
    color: colors.text,
  },
  caption: {
    fontFamily: fonts.ui,
    fontSize: 13,
    lineHeight: 18,
    color: colors.textMuted,
  },
  small: {
    fontFamily: fonts.uiMedium,
    fontSize: 12,
    lineHeight: 16,
    color: colors.text,
  },
  button: { fontFamily: fonts.uiBold, fontSize: 16, lineHeight: 20 },
} as const;

export const space = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const layout = {
  screenPaddingX: 20,
  cardGap: 14,
  sectionGap: 26,
  bottomNavHeight: 72, // add the Android bottom safe-area inset on top of this
} as const;

export const radius = {
  badge: 10,
  input: 16,
  card: 18,
  cardLarge: 24,
  sheet: 28,
  pill: 999,
} as const;

export const size = {
  touchMin: 44,
  buttonHeight: 54,
  inputHeight: 52,
  fab: 56,
  avatarSm: 44,
  avatarMd: 48,
  avatarLg: 88,
  iconStroke: 1.75, // pass as strokeWidth to lucide-react-native icons
} as const;

export const shadow = {
  card: {
    shadowColor: primitive.mutedBurgundy,
    shadowOpacity: 0.08,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  fab: {
    shadowColor: primitive.mutedBurgundy,
    shadowOpacity: 0.28,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  sheet: {
    shadowColor: primitive.warmCharcoal,
    shadowOpacity: 0.18,
    shadowRadius: 30,
    shadowOffset: { width: 0, height: -8 },
    elevation: 12,
  },
} as const;

export const theme = {
  colors,
  fonts,
  typography,
  space,
  layout,
  radius,
  size,
  shadow,
};
export type Theme = typeof theme;
