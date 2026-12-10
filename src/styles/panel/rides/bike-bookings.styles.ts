/** Styles for app/(panel)/rides/bike-bookings.tsx */
import { StyleSheet } from 'react-native';
import { colors, radius } from '@/theme';

export const styles = StyleSheet.create({
  chipBox: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  chipMuted: { fontSize: 11, color: colors.textMuted },
  chipTitle: { fontSize: 18, fontWeight: '800' },
});
