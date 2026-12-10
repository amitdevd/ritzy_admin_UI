/** Styles: Ride management pages */
import { StyleSheet } from 'react-native';
import { colors, radius } from '@/theme';

/* ---- app/(panel)/rides/bike-bookings.tsx ---- */
export const bikeBookings = StyleSheet.create({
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

/* ---- app/(panel)/rides/bookings.tsx ---- */
export const bookings = StyleSheet.create({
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

/* ---- app/(panel)/rides/coupons.tsx ---- */
export const coupons = StyleSheet.create({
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

/* ---- app/(panel)/rides/create-booking.tsx ---- */
export const createBooking = StyleSheet.create({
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

/* ---- app/(panel)/rides/heat-map.tsx ---- */
export const heatMap = StyleSheet.create({
  heatMapBlock: { gap: 16 },
  heatMapCard: { gap: 10 },
  heatMapScroll: { maxHeight: 470 },
  heatMapBox: { padding: 12, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, gap: 8 },
  heatMapFill: { flex: 1 },
  heatMapLabel: { fontWeight: '700' },
  heatMapMuted: { fontSize: 12, color: colors.textMuted },
  heatMapFill2: { flex: 1, gap: 10 },
  heatMapRow: { justifyContent: 'space-between' },
});

/* ---- app/(panel)/rides/push-notifications.tsx ---- */
export const pushNotifications = StyleSheet.create({
  pushNotificationsCard: { gap: 12 },
  pushNotificationsRow: { justifyContent: 'space-between' },
  pushNotificationsMuted: { fontSize: 11, color: colors.textMuted, fontWeight: '700', letterSpacing: 1 },
  pushNotificationsTitle: { fontSize: 16, fontWeight: '800', marginTop: 2 },
});
