/** Styles for app/(panel)/company/ritzy-coin.tsx */
import { StyleSheet } from 'react-native';
import { colors } from '@/theme';

export const styles = StyleSheet.create({
  fieldBlock: { gap: 4 },
  fieldText: { flex: 1, color: colors.text },
  field: { width: 160 },
  fieldMuted: { fontSize: 12, color: colors.textMuted },
  ritzyCoinBlock: { gap: 12 },
  ritzyCoinCard: { gap: 18 },
  ritzyCoinRow: { justifyContent: 'space-between' },
  ritzyCoinTitle: { fontSize: 22, fontWeight: '800' },
  ritzyCoinMuted: { color: colors.textMuted },
  ritzyCoinBlock2: { gap: 14 },
  ritzyCoinLabel: { fontWeight: '700', color: colors.brandDeep },
});
