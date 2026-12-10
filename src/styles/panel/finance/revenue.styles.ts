/** Styles for app/(panel)/finance/revenue.tsx */
import { StyleSheet } from 'react-native';
import { colors, radius } from '@/theme';

export const styles = StyleSheet.create({
  revenueOption: {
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
  revenueLabel: { fontWeight: '700' },
  revenueBlock: { height: 16 },
});
