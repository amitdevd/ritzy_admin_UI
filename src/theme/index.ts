import { Platform } from 'react-native';

/**
 * Theme presets. Every component reads `colors` / `gradients` from here, so a preset
 * re-skins the whole panel. The active preset is chosen per browser (Account Settings or
 * the palette icon in the top bar) and saved in localStorage; native builds use DEFAULT_THEME.
 */

type Grad = readonly [string, string, ...string[]];

interface Preset {
  id: string;
  name: string;
  /** RGB triplet of the brand colour, used for glows and translucent tints. */
  glowRgb: string;
  brand: string;
  brandDeep: string;
  brandBright: string;
  brandSoft: string;
  brandTint: string;
  accent: string;
  ink: string;
  ink2: string;
  ink3: string;
  inkLine: string;
  bg: string;
  surfaceAlt: string;
  border: string;
  borderStrong: string;
  neutralChip: string;
  track: string;
  text: string;
  textMuted: string;
  textSubtle: string;
  textOnDark: string;
  textOnDarkMuted: string;
  mapBg: Grad;
  brandGrad: Grad;
  sidebarGrad: Grad;
  heroGrad: Grad;
  inkGrad: Grad;
}

export const THEMES: Preset[] = [
  {
    id: 'aurora',
    name: 'Aurora',
    glowRgb: '124,58,237',
    brand: '#7C3AED',
    brandDeep: '#5B21B6',
    brandBright: '#A78BFA',
    brandSoft: '#EDE9FE',
    brandTint: '#F7F5FF',
    accent: '#06B6D4',
    ink: '#0A0B1E',
    ink2: '#111332',
    ink3: '#1C1F45',
    inkLine: '#262A55',
    bg: '#F4F5FB',
    surfaceAlt: '#F9FAFE',
    border: '#E4E6F2',
    borderStrong: '#CFD3E6',
    neutralChip: '#ECEEF7',
    track: '#D8DBEA',
    text: '#12142B',
    textMuted: '#5E6283',
    textSubtle: '#9A9DB9',
    textOnDark: '#EEF0FF',
    textOnDarkMuted: '#9599C4',
    mapBg: ['#141638', '#0A0B1E'],
    brandGrad: ['#8B5CF6', '#6366F1', '#06B6D4'],
    sidebarGrad: ['#16153F', '#0E0D2A', '#08081A'],
    heroGrad: ['#7C3AED', '#4338CA', '#0E7490'],
    inkGrad: ['#1C1F45', '#0A0B1E'],
  },
  {
    id: 'ocean',
    name: 'Ocean',
    glowRgb: '14,165,233',
    brand: '#0284C7',
    brandDeep: '#075985',
    brandBright: '#38BDF8',
    brandSoft: '#E0F2FE',
    brandTint: '#F2FAFF',
    accent: '#14B8A6',
    ink: '#07111F',
    ink2: '#0B1A2F',
    ink3: '#13263F',
    inkLine: '#1D3352',
    bg: '#F3F7FB',
    surfaceAlt: '#F8FBFE',
    border: '#E1E9F2',
    borderStrong: '#CBD8E6',
    neutralChip: '#EAF0F7',
    track: '#D3DEEA',
    text: '#0E1A2B',
    textMuted: '#55667D',
    textSubtle: '#93A3B8',
    textOnDark: '#EAF4FF',
    textOnDarkMuted: '#8EA6C2',
    mapBg: ['#0E2036', '#07111F'],
    brandGrad: ['#38BDF8', '#0EA5E9', '#2563EB'],
    sidebarGrad: ['#0D213D', '#09172C', '#060F1D'],
    heroGrad: ['#0EA5E9', '#1E40AF', '#0B1220'],
    inkGrad: ['#13263F', '#07111F'],
  },
  {
    id: 'emerald',
    name: 'Emerald',
    glowRgb: '16,185,129',
    brand: '#059669',
    brandDeep: '#065F46',
    brandBright: '#34D399',
    brandSoft: '#D1FAE5',
    brandTint: '#F0FDF7',
    accent: '#F59E0B',
    ink: '#06120E',
    ink2: '#0B1D17',
    ink3: '#132B23',
    inkLine: '#1D3B30',
    bg: '#F3F8F6',
    surfaceAlt: '#F8FCFA',
    border: '#E0EBE6',
    borderStrong: '#C9DAD2',
    neutralChip: '#E9F2EE',
    track: '#D2E2DA',
    text: '#0F1F19',
    textMuted: '#52695F',
    textSubtle: '#8FA59B',
    textOnDark: '#E8FBF3',
    textOnDarkMuted: '#8CB3A3',
    mapBg: ['#0F2A21', '#06120E'],
    brandGrad: ['#34D399', '#10B981', '#0F766E'],
    sidebarGrad: ['#0D2A20', '#081B15', '#05110D'],
    heroGrad: ['#10B981', '#065F46', '#0A1411'],
    inkGrad: ['#132B23', '#06120E'],
  },
  {
    id: 'sunset',
    name: 'Sunset',
    glowRgb: '244,63,94',
    brand: '#EA580C',
    brandDeep: '#9A3412',
    brandBright: '#FB923C',
    brandSoft: '#FFEDD5',
    brandTint: '#FFF8F2',
    accent: '#F43F5E',
    ink: '#140A0E',
    ink2: '#1F1016',
    ink3: '#2E1720',
    inkLine: '#40202C',
    bg: '#FBF6F4',
    surfaceAlt: '#FEFAF8',
    border: '#F0E4DF',
    borderStrong: '#E2CEC6',
    neutralChip: '#F5ECE8',
    track: '#E8D8D1',
    text: '#22140F',
    textMuted: '#6E5A52',
    textSubtle: '#AA968D',
    textOnDark: '#FFF1EA',
    textOnDarkMuted: '#C49C8E',
    mapBg: ['#2A1219', '#140A0E'],
    brandGrad: ['#FB923C', '#F43F5E', '#BE185D'],
    sidebarGrad: ['#2A1220', '#1A0B14', '#10070C'],
    heroGrad: ['#F97316', '#BE185D', '#1A0B14'],
    inkGrad: ['#2E1720', '#140A0E'],
  },
  {
    id: 'gold',
    name: 'Midnight Gold',
    glowRgb: '212,167,44',
    brand: '#B8860B',
    brandDeep: '#7A5A07',
    brandBright: '#F5D27A',
    brandSoft: '#FBF1D6',
    brandTint: '#FFFBF0',
    accent: '#E8C468',
    ink: '#0A0A0D',
    ink2: '#131318',
    ink3: '#1E1E25',
    inkLine: '#2C2C35',
    bg: '#F7F6F2',
    surfaceAlt: '#FCFBF8',
    border: '#EAE6DC',
    borderStrong: '#D9D2C2',
    neutralChip: '#F1EEE6',
    track: '#E0DACB',
    text: '#17150F',
    textMuted: '#6B6555',
    textSubtle: '#A59E8C',
    textOnDark: '#F7F1E1',
    textOnDarkMuted: '#A8A08A',
    mapBg: ['#1A1A20', '#0A0A0D'],
    brandGrad: ['#F5D27A', '#D4A72C', '#9A6F08'],
    sidebarGrad: ['#1A1A21', '#111115', '#0A0A0D'],
    heroGrad: ['#B8860B', '#3A2E12', '#0A0A0D'],
    inkGrad: ['#1E1E25', '#0A0A0D'],
  },
  {
    id: 'magenta',
    name: 'Ritzy Magenta',
    glowRgb: '211,40,100',
    brand: '#D32864',
    brandDeep: '#9E1B4A',
    brandBright: '#F0478A',
    brandSoft: '#FCE8F0',
    brandTint: '#FFF4F8',
    accent: '#F0478A',
    ink: '#0B0B10',
    ink2: '#14121A',
    ink3: '#211D29',
    inkLine: '#2E2937',
    bg: '#F7F4F7',
    surfaceAlt: '#FBF8FA',
    border: '#ECE4EA',
    borderStrong: '#DCCFD8',
    neutralChip: '#F1EAEF',
    track: '#DDD3DA',
    text: '#16121A',
    textMuted: '#6E6474',
    textSubtle: '#A097A6',
    textOnDark: '#F5EEF3',
    textOnDarkMuted: '#A99BA8',
    mapBg: ['#1B1620', '#120F16'],
    brandGrad: ['#F0478A', '#D32864', '#9E1B4A'],
    sidebarGrad: ['#1A1119', '#0E0C12', '#0B0B10'],
    heroGrad: ['#D32864', '#6E1640', '#14121A'],
    inkGrad: ['#1D1520', '#0B0B10'],
  },
];

export const DEFAULT_THEME = 'aurora';
const KEY = 'ritzy.admin.theme';

function readSaved(): string {
  if (Platform.OS !== 'web') return DEFAULT_THEME;
  try {
    return globalThis.localStorage?.getItem(KEY) ?? DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

const P: Preset = THEMES.find((t) => t.id === readSaved()) ?? THEMES[0];
export const currentThemeId = P.id;

/** Saves the choice and reloads so every stylesheet picks it up (web). */
export function applyTheme(id: string) {
  if (Platform.OS !== 'web') return;
  try {
    globalThis.localStorage?.setItem(KEY, id);
  } catch {
    /* storage unavailable */
  }
  globalThis.location?.reload();
}

const rgba = (a: number) => `rgba(${P.glowRgb},${a})`;

export const colors = {
  brand: P.brand,
  brandDeep: P.brandDeep,
  brandBright: P.brandBright,
  brandSoft: P.brandSoft,
  brandTint: P.brandTint,
  accent: P.accent,
  glow: rgba(0.3),
  glowSoft: rgba(0.15),

  ink: P.ink,
  ink2: P.ink2,
  ink3: P.ink3,
  inkLine: P.inkLine,
  mapBg: P.mapBg,

  bg: P.bg,
  surface: '#FFFFFF',
  surfaceAlt: P.surfaceAlt,
  border: P.border,
  borderStrong: P.borderStrong,
  neutralChip: P.neutralChip,
  track: P.track,

  text: P.text,
  textMuted: P.textMuted,
  textSubtle: P.textSubtle,
  textOnDark: P.textOnDark,
  textOnDarkMuted: P.textOnDarkMuted,

  success: '#16A34A',
  successSoft: '#E7F6EC',
  danger: '#DC2626',
  dangerSoft: '#FDECEC',
  warning: '#D97706',
  warningSoft: '#FEF3E2',
  info: '#2563EB',
  infoSoft: '#E8F0FE',

  overlay: 'rgba(8, 9, 20, 0.55)',
};

export const gradients = {
  brand: P.brandGrad,
  brandSoft: [P.brandTint, P.brandSoft] as const,
  ink: P.inkGrad,
  sidebar: P.sidebarGrad,
  hero: P.heroGrad,
  glow: [rgba(0.35), rgba(0)] as const,
  success: ['#22C55E', '#15803D'] as const,
  danger: ['#F87171', '#B91C1C'] as const,
};

export const radius = { xs: 6, sm: 8, md: 12, lg: 16, xl: 22, pill: 999 };
export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };

export const font = {
  family: Platform.select({
    web: '"Inter", "Segoe UI", system-ui, -apple-system, sans-serif',
    default: undefined,
  }),
  h1: 26,
  h2: 20,
  h3: 16,
  body: 14,
  small: 12,
  tiny: 11,
};

export const shadow = {
  card: Platform.select({
    web: { boxShadow: '0 1px 2px rgba(18,20,43,0.04), 0 8px 24px rgba(18,20,43,0.06)' } as object,
    default: {
      shadowColor: '#12142B',
      shadowOpacity: 0.08,
      shadowRadius: 14,
      shadowOffset: { width: 0, height: 6 },
      elevation: 3,
    },
  }),
  glow: Platform.select({
    web: { boxShadow: `0 8px 24px ${rgba(0.35)}` } as object,
    default: {
      shadowColor: P.brand,
      shadowOpacity: 0.35,
      shadowRadius: 14,
      shadowOffset: { width: 0, height: 6 },
      elevation: 6,
    },
  }),
};
