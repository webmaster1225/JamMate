/**
 * JamMates App — Design Constants
 * Based on Figma designs
 */

export const Colors = {
    // Primary brand colors
    primary: "#800020", // Burgundy
    primaryDark: "#5C0018",
    primaryLight: "#A0003A",

    // Neutrals
    white: "#FFFFFF",
    black: "#000000",
    background: "#FFFFFF",
    backgroundDark: "#1A1A2E",

    // Text
    textPrimary: "#1A1A1A",
    textSecondary: "#6B7280",
    textLight: "#A0A0B0",
    textWhite: "#FFFFFF",

    // UI
    border: "#E5E7EB",
    divider: "#F3F4F6",
    overlay: "rgba(0, 0, 0, 0.5)",
} as const;

export const Fonts = {
    // Using system font stack — Inter is available on modern devices
    // We'll add custom font loading later if needed
    regular: {
        fontFamily: "System",
        fontWeight: "400" as const,
    },
    medium: {
        fontFamily: "System",
        fontWeight: "500" as const,
    },
    semiBold: {
        fontFamily: "System",
        fontWeight: "600" as const,
    },
    bold: {
        fontFamily: "System",
        fontWeight: "700" as const,
    },
} as const;

export const FontSizes = {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    "2xl": 24,
    "3xl": 30,
    "4xl": 36,
    "5xl": 42,
} as const;

export const Spacing = {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    "2xl": 24,
    "3xl": 32,
    "4xl": 40,
    "5xl": 48,
} as const;

export const BorderRadius = {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999,
} as const;
