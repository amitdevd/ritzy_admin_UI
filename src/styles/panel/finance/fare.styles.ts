/** Styles for app/(panel)/finance/fare.tsx */
import { StyleSheet } from 'react-native';
import { colors } from '@/theme';

export const styles = StyleSheet.create({
  baseFareRow: { justifyContent: 'space-between' },
  baseFareBlock: { gap: 14 },
  priceTypeField: { flex: 1 },
  surgeDetailBox: { paddingHorizontal: 12, height: 38, borderRadius: 10, backgroundColor: colors.brandSoft },
  surgeDetailLabel: { fontSize: 12, fontWeight: '700', color: colors.brandDeep },
  surgeDetailBlock: { gap: 16 },
  additionalCard: { gap: 18 },
  additionalRow: { justifyContent: 'flex-end' },
  additionalTitle: { fontWeight: '800' },
});
