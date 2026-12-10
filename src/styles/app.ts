/** Styles: Root, panel layout, landing page, dashboard */
import { StyleSheet } from 'react-native';
import { colors, font, gradients, radius, shadow } from '@/theme';

/* ---- app/(panel)/_layout.tsx ---- */
export const panelLayout = StyleSheet.create({
  panelLayoutRow: { flex: 1, flexDirection: 'row', backgroundColor: colors.ink },
  panelLayoutFill: { flex: 1, backgroundColor: colors.bg },
  panelLayoutFill2: { flex: 1 },
  panelLayoutPressable: { backgroundColor: colors.overlay },
  panelLayoutBlock: { height: '100%', width: 268 },
});

/* ---- app/(panel)/dashboard.tsx ---- */
export const dashboard = StyleSheet.create({
  hero: { borderRadius: radius.xl, padding: 24, flexDirection: 'row', flexWrap: 'wrap', gap: 20, alignItems: 'center', overflow: 'hidden' },
  orb: { position: 'absolute', width: 300, height: 300, borderRadius: 150, backgroundColor: colors.glow, top: -140, right: 120 },
  heroKicker: { color: 'rgba(255,255,255,0.7)', fontSize: 11, letterSpacing: 2.5, fontWeight: '800' },
  heroTitle: { color: '#fff', fontSize: 26, fontWeight: '800', marginTop: 8, letterSpacing: -0.5 },
  heroSub: { color: 'rgba(255,255,255,0.75)', marginTop: 8, lineHeight: 20, maxWidth: 520 },
  filterCard: {
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderRadius: radius.lg,
    padding: 14,
    gap: 10,
    flexGrow: 1,
    flexShrink: 1,
    minWidth: 240,
    maxWidth: 520,
  },
  bcard: { borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, padding: 16, gap: 12, backgroundColor: colors.surfaceAlt },
  bTitle: { fontSize: 16, fontWeight: '800', color: colors.text },
  bTotal: { minWidth: 40, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 10 },
  bGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  bCell: {
    flexGrow: 1,
    flexBasis: 92,
    backgroundColor: '#fff',
    borderRadius: radius.sm,
    padding: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  bVal: { fontSize: 18, fontWeight: '800', color: colors.text },
  bKey: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
  cab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
    padding: 12,
    borderRadius: radius.md,
    backgroundColor: colors.brandSoft,
  },

  // moved from inline styles
  bookingCardPressable: { borderColor: colors.brand, transform: [{ translateY: -2 }] },
  bookingCardRow: { justifyContent: 'space-between' },
  bookingCardBlock: { color: '#fff', fontWeight: '800' },
  bookingCardRow2: { justifyContent: 'flex-end' },
  bookingCardLabel: { color: colors.brand, fontWeight: '700', fontSize: 12 },
  dashboardFill: { flex: 1, minWidth: 260 },
  dashboardRow: { marginLeft: 'auto', flexDirection: 'row', alignItems: 'center', gap: 6 },
  dashboardMuted: { fontSize: 11, color: colors.textMuted },
  dashboardLabel: { fontWeight: '700', color: colors.text },
});

/* ---- app/_layout.tsx ---- */
export const rootLayout = StyleSheet.create({
  rootLayoutFill: { flex: 1, backgroundColor: colors.bg },
});

/* ---- app/index.tsx (landing page) ---- */
export const landing = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.bg },
  scroll: { flex: 1 },
  container: { width: '100%', maxWidth: 1180, alignSelf: 'center', paddingHorizontal: 24 },
  fill: { flex: 1, minWidth: 0 },

  header: { height: 68, justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.92)', borderBottomWidth: 1, borderBottomColor: colors.border, zIndex: 10 },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logo: { width: 96, height: 40 },
  nav: { flexDirection: 'row', gap: 4, marginLeft: 'auto' },
  navLink: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: radius.sm },
  navLinkHover: { backgroundColor: colors.brandTint },
  navText: { color: colors.textMuted, fontWeight: '600', fontSize: 14 },
  cta: { marginLeft: 'auto', borderRadius: radius.sm, ...(shadow.glow as object) },
  ctaHover: { transform: [{ translateY: -2 }] },
  ctaInner: { flexDirection: 'row', alignItems: 'center', gap: 8, height: 40, paddingHorizontal: 18, borderRadius: radius.sm },
  ctaText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  ctaLarge: { marginLeft: 0, alignSelf: 'flex-start', marginTop: 24 },
  ctaInnerLarge: { flexDirection: 'row', alignItems: 'center', gap: 10, height: 52, paddingHorizontal: 26, borderRadius: radius.md },
  ctaTextLarge: { color: '#fff', fontWeight: '800', fontSize: 16 },

  hero: { paddingVertical: 72, overflow: 'hidden' },
  orbA: { position: 'absolute', width: 480, height: 480, borderRadius: 240, backgroundColor: colors.glow, top: -180, right: -120 },
  orbB: { position: 'absolute', width: 320, height: 320, borderRadius: 160, backgroundColor: 'rgba(255,255,255,0.06)', bottom: -140, left: -80 },
  heroRow: { flexDirection: 'row', alignItems: 'center', gap: 48 },
  heroStack: { flexDirection: 'column', alignItems: 'stretch' },
  heroCopy: { flex: 1.1, minWidth: 0 },
  pill: {
    flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 6,
    borderRadius: radius.pill, backgroundColor: 'rgba(255,255,255,0.14)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.22)',
  },
  pillText: { color: '#fff', fontSize: 12, fontWeight: '700', letterSpacing: 0.4 },
  h1: { color: '#fff', fontSize: 56, lineHeight: 62, fontWeight: '900', letterSpacing: -1.6, marginTop: 20, fontFamily: font.family },
  h1Small: { fontSize: 38, lineHeight: 44 },
  heroSub: { color: 'rgba(255,255,255,0.82)', fontSize: 18, lineHeight: 28, marginTop: 18, maxWidth: 560 },
  heroCtas: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 32 },
  btnLight: { flexDirection: 'row', alignItems: 'center', gap: 8, height: 50, paddingHorizontal: 22, borderRadius: radius.md, backgroundColor: '#fff' },
  btnLightText: { color: colors.brandDeep, fontWeight: '800', fontSize: 15 },
  btnGhost: {
    flexDirection: 'row', alignItems: 'center', gap: 8, height: 50, paddingHorizontal: 22, borderRadius: radius.md,
    borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.5)', backgroundColor: 'rgba(255,255,255,0.06)',
  },
  btnGhostText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  lift: { transform: [{ translateY: -2 }] },
  phoneWrap: { flex: 0.9, alignItems: 'center', minWidth: 0 },
  phone: {
    width: 320, maxWidth: '100%', padding: 12, paddingTop: 30, borderRadius: 40, backgroundColor: colors.ink, borderWidth: 6,
    borderColor: 'rgba(255,255,255,0.12)', ...(shadow.glow as object),
  },
  notch: { position: 'absolute', top: 10, alignSelf: 'center', width: 90, height: 10, borderRadius: 5, backgroundColor: 'rgba(255,255,255,0.12)', zIndex: 2 },
  rideCard: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 12, padding: 14, borderRadius: radius.lg, backgroundColor: '#fff' },
  rideAvatar: { width: 38, height: 38, borderRadius: 19, backgroundColor: colors.brand, alignItems: 'center', justifyContent: 'center' },
  rideName: { fontWeight: '800', color: colors.text },
  rideMeta: { color: colors.textMuted, fontSize: 12, marginTop: 2 },

  stats: {
    flexDirection: 'row', flexWrap: 'wrap', marginTop: -36, backgroundColor: '#fff', borderRadius: radius.xl, borderWidth: 1,
    borderColor: colors.border, paddingVertical: 22, ...(shadow.card as object),
  },
  stat: { flexGrow: 1, flexBasis: 160, alignItems: 'center', paddingVertical: 6 },
  statValue: { fontSize: 32, fontWeight: '900', color: colors.brand, letterSpacing: -0.8 },
  statLabel: { color: colors.textMuted, marginTop: 2, fontWeight: '600' },

  section: { paddingVertical: 80 },
  sectionTint: { backgroundColor: colors.surfaceAlt, borderTopWidth: 1, borderBottomWidth: 1, borderColor: colors.border },
  heading: { marginBottom: 36, maxWidth: 640 },
  kicker: { color: colors.brand, fontWeight: '900', letterSpacing: 2.5, fontSize: 12 },
  h2: { fontSize: 36, lineHeight: 42, fontWeight: '900', color: colors.text, letterSpacing: -1, marginTop: 10, fontFamily: font.family },
  sub: { color: colors.textMuted, fontSize: 16, lineHeight: 25, marginTop: 12 },

  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 18 },
  gridItem: { flexGrow: 1, flexBasis: 250 },
  card: { flex: 1, padding: 24, borderRadius: radius.xl, backgroundColor: '#fff', borderWidth: 1, borderColor: colors.border, gap: 10, ...(shadow.card as object) },
  cardIcon: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  cardTitle: { fontSize: 18, fontWeight: '800', color: colors.text },
  cardText: { color: colors.textMuted, lineHeight: 22 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 6 },
  tag: {
    fontSize: 12, fontWeight: '700', color: colors.brandDeep, backgroundColor: colors.brandSoft, paddingHorizontal: 10, paddingVertical: 4,
    borderRadius: radius.pill, overflow: 'hidden',
  },

  steps: { flexDirection: 'row', flexWrap: 'wrap', gap: 18 },
  step: { flexGrow: 1, flexBasis: 280, padding: 26, borderRadius: radius.xl, backgroundColor: '#fff', borderWidth: 1, borderColor: colors.border, gap: 10 },
  stepNum: { position: 'absolute', right: 22, top: 14, fontSize: 44, fontWeight: '900', color: colors.brandSoft },

  split: { flexDirection: 'row', gap: 48, alignItems: 'center' },
  safetyGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  safetyItem: {
    flexGrow: 1, flexBasis: 200, flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: radius.lg,
    backgroundColor: colors.brandTint, borderWidth: 1, borderColor: colors.brandSoft,
  },
  safetyText: { fontWeight: '700', color: colors.text },

  band: { flexDirection: 'row', alignItems: 'center', gap: 28, padding: 40, borderRadius: radius.xl, overflow: 'hidden' },
  bandOrb: { position: 'absolute', width: 300, height: 300, borderRadius: 150, backgroundColor: colors.glow, right: -60, top: -120 },
  bandTitle: { color: '#fff', fontSize: 28, fontWeight: '900', letterSpacing: -0.6 },
  bandSub: { color: colors.textOnDarkMuted, fontSize: 15, lineHeight: 23, marginTop: 10, maxWidth: 520 },
  storeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  store: {
    flexDirection: 'row', alignItems: 'center', gap: 10, height: 52, paddingHorizontal: 20, borderRadius: radius.md,
    backgroundColor: 'rgba(255,255,255,0.08)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)',
  },
  storeText: { color: '#fff', fontWeight: '700' },

  preview: { flexDirection: 'row', height: 320, borderRadius: radius.xl, overflow: 'hidden', borderWidth: 1, borderColor: colors.border, backgroundColor: colors.bg, ...(shadow.card as object) },
  previewSide: { width: 70, paddingTop: 22, paddingHorizontal: 12, gap: 10 },
  previewLine: { height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.18)' },
  previewLineActive: { backgroundColor: colors.brandBright },
  previewBody: { flex: 1, padding: 16, gap: 12 },
  previewHero: { height: 70, borderRadius: radius.md },
  previewTiles: { flexDirection: 'row', gap: 10 },
  previewTile: { flex: 1, padding: 12, borderRadius: radius.md, backgroundColor: '#fff', borderWidth: 1, borderColor: colors.border },
  previewTileLabel: { fontSize: 11, color: colors.textMuted, fontWeight: '600' },
  previewTileValue: { fontSize: 16, fontWeight: '900', color: colors.text, marginTop: 4 },
  previewRow: { height: 22, borderRadius: 6, backgroundColor: '#fff', borderWidth: 1, borderColor: colors.border },

  footer: { backgroundColor: colors.ink, paddingVertical: 40, gap: 24 },
  footerRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 20 },
  footerLinks: { flexDirection: 'row', flexWrap: 'wrap', gap: 22 },
  footerLink: { color: colors.textOnDarkMuted, fontWeight: '600' },
  copy: { textAlign: 'center', color: colors.textOnDarkMuted, fontSize: 12 },
});
