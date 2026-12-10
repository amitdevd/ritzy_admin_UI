/** Styles for app/(panel)/rides/create-booking.tsx */
import { StyleSheet } from 'react-native';
import { colors, radius } from '@/theme';

export const styles = StyleSheet.create({
  createBookingBlock: { gap: 18, alignItems: 'flex-start' },
  createBookingFill: { flex: 1, gap: 18, alignSelf: 'stretch' },
  createBookingBox: { marginTop: 14, padding: 14, borderRadius: radius.md, backgroundColor: colors.brandTint },
  createBookingFill2: { flex: 1 },
  createBookingTitle: { fontWeight: '800', fontSize: 16 },
  createBookingMuted: { color: colors.textMuted },
  createBookingBlock2: { gap: 12, marginTop: 14 },
  createBookingOption: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: radius.md, borderWidth: 1.5 },
  createBookingLabel: { fontWeight: '700' },
  createBookingLabel2: { fontWeight: '700', marginTop: 18, marginBottom: 10 },
  createBookingOption2: { flex: 1, padding: 18, borderRadius: radius.lg, borderWidth: 2, alignItems: 'center', gap: 8 },
  createBookingField: { marginTop: 14 },
  createBookingBlock3: { alignSelf: 'stretch', gap: 18 },
  createBookingBlock4: { gap: 14 },
  createBookingRow: { justifyContent: 'space-between' },
  createBookingRow2: { justifyContent: 'space-between', paddingVertical: 6 },
  createBookingRow3: { justifyContent: 'space-between', paddingTop: 10, marginTop: 6, borderTopWidth: 1, borderTopColor: colors.border },
  createBookingTitle2: { fontWeight: '800' },
  createBookingTitle3: { fontWeight: '800', fontSize: 18, color: colors.brand },
  createBookingButton: { marginTop: 16 },
  createBookingButton2: { alignSelf: 'flex-end', marginTop: 16 },
});
