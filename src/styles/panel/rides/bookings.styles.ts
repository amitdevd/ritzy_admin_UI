/** Styles for app/(panel)/rides/bookings.tsx */
import { StyleSheet } from 'react-native';
import { colors, radius } from '@/theme';

export const styles = StyleSheet.create({
  counterBox: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.md,
    borderWidth: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  counterMuted: { fontSize: 11, color: colors.textMuted },
  counterTitle: { fontSize: 18, fontWeight: '800' },
  bookingsMuted: { color: colors.textSubtle },
});
