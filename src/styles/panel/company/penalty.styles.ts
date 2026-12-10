/** Styles for app/(panel)/company/penalty.tsx */
import { StyleSheet } from 'react-native';
import { colors, radius } from '@/theme';

export const styles = StyleSheet.create({
  penaltyRow: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.border },
  penaltyRowFill: { flex: 1, minWidth: 260 },
  penaltyRowLabel: { fontSize: 14, fontWeight: '600' },
  penaltyRowMuted: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  penaltyRowField: { width: 220 },
  penaltyRowMuted2: { color: colors.textMuted, fontSize: 12 },
  penaltyBlock: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.border, gap: 10 },
  penaltyLabel: { fontWeight: '600' },
  penaltyMuted: { color: colors.textMuted, fontWeight: '400', fontSize: 12 },
  penaltyBox: { flex: 1, minWidth: 240, padding: 12, borderRadius: radius.md, backgroundColor: colors.surfaceAlt, gap: 8 },
  penaltyBox2: { flex: 1, minWidth: 260, padding: 14, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, gap: 8 },
});
