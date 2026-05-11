// Design tokens for "The Cinematic Curator" — derived from the Stitch design system.
// All values map 1:1 to the Tailwind config in the original Stitch HTML mockups.

export const colors = {
  // Surfaces (deep charcoals, no pure black)
  surface: '#131313',
  surfaceContainerLowest: '#0E0E0E',
  surfaceContainerLow: '#1C1B1B',
  surfaceContainer: '#201F1F',
  surfaceContainerHigh: '#2A2A2A',
  surfaceContainerHighest: '#353534',
  surfaceBright: '#3A3939',
  surfaceVariant: '#353534',

  // Brand + primary
  brand: '#E5383B',
  primary: '#FFB3AE',
  primaryContainer: '#FF5351',
  primaryFixedDim: '#FFB3AE',
  onPrimary: '#68000B',
  onPrimaryContainer: '#5C0008',

  // Secondary (deep bordeaux for active chips/glow)
  secondary: '#FFB3AE',
  secondaryContainer: '#822625',
  onSecondary: '#630E11',

  // Text
  onSurface: '#E5E2E1',
  onSurfaceVariant: '#E4BDBA',
  onBackground: '#E5E2E1',

  // Outlines
  outline: '#AB8886',
  outlineVariant: '#5B403E',

  // Status
  error: '#FFB4AB',
  errorContainer: '#93000A',

  // Bottom nav inactive
  inactiveTab: '#E4BDBA',
  inactiveTabOpacity: 0.6,
};

export const fonts = {
  // Headlines / display
  headlineRegular: 'Manrope_400Regular',
  headlineBold: 'Manrope_700Bold',
  headlineExtraBold: 'Manrope_800ExtraBold',
  // Body / labels
  bodyRegular: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
  bodySemiBold: 'Inter_600SemiBold',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 40,
};

export const radii = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

export const shadows = {
  // Tonal layering, not heavy drop-shadows
  card: {
    shadowColor: '#0E0E0E',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 6,
  },
  bottomNav: {
    shadowColor: '#0E0E0E',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 12,
  },
};
