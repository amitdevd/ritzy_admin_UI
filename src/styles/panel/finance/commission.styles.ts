/** Styles for app/(panel)/finance/commission.tsx */
import { StyleSheet } from 'react-native';
import { colors } from '@/theme';

export const styles = StyleSheet.create({
  commissionCard: { maxWidth: 640, gap: 18 },
  commissionRow: { alignItems: 'flex-end' },
  commissionField: { flex: 1 },
  commissionTitle: { fontWeight: '800', color: colors.brand },
  commissionBox: { padding: 14, borderRadius: 12, backgroundColor: colors.brandTint },
  commissionMuted: { color: colors.textMuted },
  commissionTitle2: { fontSize: 24, fontWeight: '800', color: colors.brand },
});
