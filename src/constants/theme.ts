// StudySlot design tokens. Every value comes from the Figma styles (theme: Sunrise, font: Nunito).
export const colors = {
  primary: '#B93A09',
  primarySoft: '#FFE7D6',
  primaryPressed: '#8F2F08',
  ink: '#2B1B12',
  muted: '#7A5C4A',
  disabledText: '#B79F90',
  sun: '#F5B301',
  success: '#276A2B',
  error: '#B42318',
  background: '#FFF8F1',
  surface: '#FFFFFF',
  line: '#F0DFD0',
  disabled: '#E8D5C7',
  sunSoft: '#FFF0C2',
  successSoft: '#E4F3E3',
  errorSoft: '#FDE7E4',
} as const;

export const fonts = {
  regular: 'Nunito_400Regular',
  semibold: 'Nunito_600SemiBold',
  bold: 'Nunito_700Bold',
} as const;

// Text styles (same names and sizes as the Figma text styles)
export const typography = {
  display: { fontFamily: fonts.bold, fontSize: 44, lineHeight: 52 },
  title: { fontFamily: fonts.bold, fontSize: 24, lineHeight: 30 },
  heading: { fontFamily: fonts.semibold, fontSize: 17, lineHeight: 24 },
  cardTitle: { fontFamily: fonts.semibold, fontSize: 16, lineHeight: 22 },
  body: { fontFamily: fonts.regular, fontSize: 15, lineHeight: 22 },
  small: { fontFamily: fonts.regular, fontSize: 14, lineHeight: 20 },
  button: { fontFamily: fonts.semibold, fontSize: 16, lineHeight: 22 },
  chip: { fontFamily: fonts.semibold, fontSize: 14, lineHeight: 20 },
  label: { fontFamily: fonts.semibold, fontSize: 12, lineHeight: 16 },
} as const;

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;
export const radius = { input: 12, button: 14, banner: 14, session: 18, card: 20, hero: 24, pill: 999 } as const;

export const TAP = 44; // minimum tap target (px)
export const MAX_WIDTH = 430; // the app is phone-sized, also in a desktop browser

// Shadows (Figma effect styles Shadow/Card, Shadow/Blue, Shadow/Button, Shadow/Up)
export const shadows = {
  card: '0px 4px 16px rgba(43, 27, 18, 0.08)',
  hero: '0px 12px 28px rgba(185, 58, 9, 0.28)',
  button: '0px 4px 12px rgba(185, 58, 9, 0.24)',
  up: '0px -4px 16px rgba(43, 27, 18, 0.08)',
} as const;
