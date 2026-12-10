/** Styles for components/shell/Sidebar.tsx */
import { StyleSheet } from 'react-native';
import { colors, font, radius } from '@/theme';

export const styles = StyleSheet.create({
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
  monoText: { color: '#fff', fontWeight: '900', fontSize: 20 },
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
