/** Styles for app/(panel)/finance/payout.tsx */
import { StyleSheet } from 'react-native';
import { colors, radius } from '@/theme';

export const styles = StyleSheet.create({
  payoutTitle: { fontWeight: '800', color: colors.brand },
  payoutOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    height: 40,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.brand,
    backgroundColor: '#fff',
  },
  payoutLabel: { fontWeight: '700' },
  payoutBlock: { height: 16 },
});
