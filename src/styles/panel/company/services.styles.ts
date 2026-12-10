/** Styles for app/(panel)/company/services.tsx */
import { StyleSheet } from 'react-native';
import { colors, radius } from '@/theme';

export const styles = StyleSheet.create({
  servicesCard: { gap: 14 },
  servicesRow: { justifyContent: 'space-between' },
  servicesTitle: { fontSize: 20, fontWeight: '800' },
  servicesBox: {
    flexGrow: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    padding: 10,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
  },
  servicesLabel: { fontWeight: '600' },
});
