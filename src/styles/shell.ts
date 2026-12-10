/** Styles: Sidebar, top bar, auth card, theme picker */
import { StyleSheet } from 'react-native';
import { colors, font, radius, shadow } from '@/theme';

/* ---- components/shell/AuthCard.tsx ---- */
export const authCard = StyleSheet.create({
  card: {
    width: '100%',
    maxWidth: 440,
    backgroundColor: '#fff',
    borderRadius: radius.xl,
    padding: 32,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  accent: { position: 'absolute', top: 0, left: 0, right: 0, height: 4 },
  back: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: colors.neutralChip,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  title: { fontSize: 26, fontWeight: '800', color: colors.text, letterSpacing: -0.5 },
  sub: { color: colors.textMuted, marginTop: 6, lineHeight: 20 },

  // moved from inline styles
  authCardBlock: { marginTop: 24, gap: 16 },
  textLinkLabel: { color: colors.brand, fontWeight: '700', fontSize: 13 },
});

/* ---- components/shell/Sidebar.tsx ---- */
export const sidebar = StyleSheet.create({
  wrap: { height: '100%', borderRightWidth: 1, borderRightColor: colors.inkLine, overflow: 'hidden' },
  glow: { position: 'absolute', top: -120, left: -120, width: 360, height: 360, borderRadius: 180, overflow: 'hidden', zIndex: 0 },
  brand: {
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 16,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.inkLine,
  },
  logo: { width: 170, height: 70 },
  brandSub: { color: colors.textOnDarkMuted, fontSize: 10, letterSpacing: 2.4, marginTop: 6, fontWeight: '700' },
  mono: { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  section: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 12,
    height: 44,
    borderRadius: radius.md,
    overflow: 'hidden',
  },
  sectionHover: { backgroundColor: 'rgba(255,255,255,0.05)' },
  sectionText: { flex: 1, color: colors.textOnDark, fontSize: 14, fontWeight: '600', fontFamily: font.family },
  subList: { marginLeft: 21, paddingLeft: 12, borderLeftWidth: 1, borderLeftColor: colors.inkLine, marginVertical: 4 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 10, height: 36, paddingHorizontal: 8, borderRadius: radius.sm },
  dot: { width: 6, height: 3, borderRadius: 2, backgroundColor: colors.inkLine },
  itemText: { flex: 1, color: colors.textOnDarkMuted, fontSize: 13, fontFamily: font.family },
  footer: { padding: 16, borderTopWidth: 1, borderTopColor: colors.inkLine },

  // moved from inline styles
  sidebarBlock: { paddingHorizontal: 8 },
  sidebarContent: { paddingVertical: 8 },
  sidebarBlock2: { marginBottom: 4 },
  sidebarPressable: { justifyContent: 'center' },
  sidebarGradient: { borderRadius: radius.md },
  sidebarText: { color: '#fff' },
  sidebarPressable2: { backgroundColor: 'rgba(255,255,255,0.06)', transform: [{ translateX: 3 }] },
  sidebarBlock3: { backgroundColor: colors.brandBright, width: 14 },
  sidebarLabel: { color: '#fff', fontWeight: '700' },
  sidebarText2: { color: colors.textOnDarkMuted, fontSize: 11 },
});

/* ---- components/shell/ThemePicker.tsx ---- */
export const themePicker = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  card: { width: 150, borderRadius: radius.md, borderWidth: 2, overflow: 'hidden', backgroundColor: '#fff' },
  preview: { height: 88, flexDirection: 'row' },
  side: { width: 30, paddingTop: 10, paddingHorizontal: 6, gap: 5 },
  line: { height: 3, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.25)' },
  hero: { height: 26, borderRadius: 5 },
  tile: { flex: 1, height: 18, borderRadius: 4, borderWidth: 1, backgroundColor: '#fff' },
  btn: { height: 9, width: 44, borderRadius: 4 },
  label: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 8 },

  // moved from inline styles
  themePickerFill: { flex: 1, padding: 6, gap: 5 },
  themePickerRow: { flexDirection: 'row', gap: 4 },
  themePickerLabel: { fontWeight: '700', color: colors.text, flex: 1 },
});

/* ---- components/shell/TopBar.tsx ---- */
export const topBar = StyleSheet.create({
  bar: {
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  crumb: { fontSize: 13, color: colors.textMuted, fontWeight: '600', fontFamily: font.family },
  cta: { borderRadius: radius.sm },
  ctaInner: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, height: 36, borderRadius: radius.sm },
  sos: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.danger,
    paddingLeft: 10,
    paddingRight: 4,
    height: 30,
    borderRadius: 15,
  },
  sosText: { color: '#fff', fontWeight: '900', fontSize: 12, letterSpacing: 1 },
  sosCount: { backgroundColor: '#fff', width: 20, height: 20, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  profile: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingLeft: 8 },
  dropdown: {
    position: 'absolute',
    top: 60,
    right: 16,
    width: 240,
    backgroundColor: '#fff',
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...(shadow.card as object),
  },
  ddItem: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12 },

  // moved from inline styles
  topBarFill: { flex: 1 },
  topBarMuted: { color: colors.textSubtle },
  topBarText: { color: colors.text },
  topBarLabel: { color: '#fff', fontWeight: '700', fontSize: 13 },
  topBarBlock: { left: 2, top: -14 },
  topBarTitle: { color: colors.danger, fontSize: 10, fontWeight: '800' },
  topBarLabel2: { fontWeight: '700', color: colors.text, fontSize: 13 },
  topBarMuted2: { color: colors.textMuted, fontSize: 11 },
  topBarBlock2: { padding: 14, borderBottomWidth: 1, borderBottomColor: colors.border, gap: 6 },
  topBarLabel3: { fontWeight: '700', color: colors.text },
  topBarPressable: { backgroundColor: colors.brandTint },
  topBarLabel4: { fontWeight: '600' },
});
