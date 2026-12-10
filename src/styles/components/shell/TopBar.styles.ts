/** Styles for components/shell/TopBar.tsx */
import { StyleSheet } from 'react-native';
import { colors, font, radius, shadow } from '@/theme';

export const styles = StyleSheet.create({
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
