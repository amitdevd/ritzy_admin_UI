/** Styles for app/(panel)/rides/coupons.tsx */
import { StyleSheet } from 'react-native';
import { colors } from '@/theme';

export const styles = StyleSheet.create({
  discountSettingLabel: { fontWeight: '600', fontSize: 13 },
  discountSettingField: { width: 140 },
  couponsBox: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.brand,
  },
  couponsTitle: { color: colors.brand, fontWeight: '800' },
  couponsLabel: { fontWeight: '700' },
  couponsField: { flex: 1 },
  couponsRow: { marginTop: 14 },
  couponsButton: { alignSelf: 'flex-end', marginTop: 16 },
});
