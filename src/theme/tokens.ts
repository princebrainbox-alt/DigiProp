/**
 * Design values from the Digi-Estate visual language.
 *
 * Use NativeWind classes in UI (`bg-lingua-purple`, `type-h1`, etc.).
 * These constants are available when a React Native-only prop needs a value.
 */
export const colors = {
  linguaPurple: "#6C4EF5",
  linguaDeepPurple: "#5B3BF6",
  linguaBlue: "#4D8BFF",
  linguaGreen: "#21C16B",
  success: "#21C16B",
  warning: "#FFC800",
  streak: "#FF8A00",
  error: "#FF4D4F",
  info: "#4D8BFF",
  textPrimary: "#0D132B",
  textSecondary: "#6B7280",
  border: "#E5E7EB",
  surface: "#F6F7FB",
  background: "#FFFFFF",
} as const;

export const fontFamilies = {
  regular: "Poppins-Regular",
  medium: "Poppins-Medium",
  semibold: "Poppins-SemiBold",
  bold: "Poppins-Bold",
} as const;

export const typography = {
  h1: { fontFamily: fontFamilies.bold, fontSize: 32, lineHeight: 38.4 },
  h2: { fontFamily: fontFamilies.semibold, fontSize: 24, lineHeight: 31.2 },
  h3: { fontFamily: fontFamilies.semibold, fontSize: 20, lineHeight: 26 },
  h4: { fontFamily: fontFamilies.medium, fontSize: 16, lineHeight: 22.4 },
  bodyLarge: { fontFamily: fontFamilies.regular, fontSize: 16, lineHeight: 25.6 },
  bodyMedium: { fontFamily: fontFamilies.regular, fontSize: 14, lineHeight: 22.4 },
  bodySmall: { fontFamily: fontFamilies.regular, fontSize: 13, lineHeight: 20.8 },
  caption: { fontFamily: fontFamilies.regular, fontSize: 11, lineHeight: 15.4 },
} as const;

export type AppColor = keyof typeof colors;
export type TypographyStyle = keyof typeof typography;
