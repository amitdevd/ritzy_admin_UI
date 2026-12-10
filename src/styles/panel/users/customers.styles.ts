/** Styles for app/(panel)/users/customers.tsx */
import { StyleSheet } from 'react-native';
import { colors, radius } from '@/theme';

export const styles = StyleSheet.create({
  countEyeLabel: { fontWeight: '700' },
  customersBlock: { gap: 14 },
  customersButton: { alignSelf: 'flex-end' },
  customersBox: { padding: 12, borderRadius: radius.md, backgroundColor: colors.surfaceAlt, marginBottom: 10 },
  customersBox2: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: colors.brandSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  customersFill: { flex: 1 },
  customersMuted: { color: colors.textMuted, fontSize: 12 },
  customersLabel: { fontWeight: '600', color: colors.brandDeep },
  customersRow: { paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: colors.border },
  customersText: { flex: 1, fontSize: 16 },
  customersTitle: { fontSize: 18, fontWeight: '800' },
});
