// Tema visual do FitPlus (área do aluno), baseado no desenho "FitPlus novo visual".
// Todas as cores, raios e tamanhos de fonte das telas novas saem daqui.

export const colors = {
  /** Fundo atrás das telas (bordas, modais) */
  bgDeep: '#0C0E12',
  /** Fundo padrão das telas */
  bg: '#15181E',
  /** Cartões */
  card: '#20252E',
  /** Botões secundários, campos dentro de cartões, trilhos de barra */
  cardHigh: '#2C333F',
  /** Bordas de campos e avatares */
  border: '#3A4352',
  text: '#F2F4F7',
  muted: '#A7B0BF',
  primary: '#FF6B2C',
  primarySoft: '#FF8A57',
  /** Texto sobre fundo laranja */
  onPrimary: '#15181E',
  success: '#34C77B',
  danger: '#FF8A80',
  /** Área de vídeo */
  video: '#05070A',
  overlay: 'rgba(0,0,0,0.6)',
} as const;

export const radius = {
  sm: 8,
  md: 14,
  lg: 18,
  xl: 28,
  phone: 36,
  pill: 999,
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
} as const;

export const font = {
  display: 44,
  hero: 40,
  title: 27,
  heading: 17,
  body: 15,
  small: 14,
  tiny: 12,
} as const;

export const theme = { colors, radius, spacing, font };
export default theme;
