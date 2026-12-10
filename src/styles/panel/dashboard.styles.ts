/** Styles for app/(panel)/dashboard.tsx */
import { StyleSheet } from 'react-native';
import { colors, radius } from '@/theme';

export const styles = StyleSheet.create({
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
