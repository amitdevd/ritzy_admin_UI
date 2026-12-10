/** Styles for components/ui/DataTable.tsx */
import { StyleSheet } from 'react-native';
import { colors, font, radius } from '@/theme';

export const styles = StyleSheet.create({
  wrap: { backgroundColor: '#fff', borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, overflow: 'hidden' },
  head: { flexDirection: 'row', backgroundColor: colors.ink2 },
  headText: { color: colors.textOnDark, fontSize: 12, fontWeight: '700', letterSpacing: 0.3, fontFamily: font.family },
  row: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: colors.border, minHeight: 48, alignItems: 'center' },
  cell: { paddingHorizontal: 12, paddingVertical: 10, justifyContent: 'center' },
  cellText: { color: colors.text, fontSize: 13, fontFamily: font.family },
  footer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  footText: { color: colors.textMuted, fontSize: 12, fontFamily: font.family },
  pageBtn: {
    minWidth: 30,
    height: 30,
    paddingHorizontal: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pageText: { fontSize: 12, fontWeight: '600', color: colors.text },
  cellAction: { flexDirection: 'row', alignItems: 'center', gap: 4, padding: 6, borderRadius: 8, alignSelf: 'flex-start' },

  // moved from inline styles
  dataTablePressable: { alignItems: 'center' },
  dataTableRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  dataTableBlock: { flexGrow: 1 },
  dataTableBlock2: { padding: 32, alignItems: 'center' },
  dataTableMuted: { color: colors.textMuted, marginTop: 6 },
  dataTableBlock3: { backgroundColor: colors.surfaceAlt },
  dataTableBlock4: { alignItems: 'flex-end' },
  dataTableRow2: { flexDirection: 'row', gap: 4 },
  pageBtnPressable: { backgroundColor: colors.brand, borderColor: colors.brand },
  pageBtnPressable2: { opacity: 0.4 },
  pageBtnText: { color: '#fff' },
  cellActionPressable: { backgroundColor: colors.brandSoft },
  cellActionLabel: { fontSize: 11, fontWeight: '600' },
});
