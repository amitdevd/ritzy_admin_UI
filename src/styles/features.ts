/** Styles: Shared feature modals */
import { StyleSheet } from 'react-native';
import { colors, radius } from '@/theme';

/* ---- features/bookingModals.tsx ---- */
export const bookingModals = StyleSheet.create({
  assignListBlock: { gap: 12 },
  assignListMuted: { textAlign: 'center', color: colors.textMuted },
  assignListOption: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 10, borderRadius: radius.md, borderWidth: 1 },
  assignListLabel: { flex: 1, fontWeight: '600' },
  assignListButton: { alignSelf: 'center' },
  bookingModalsLabel: { color: colors.success, fontWeight: '600' },
  bookingModalsText: { textAlign: 'center', lineHeight: 22 },
  bookingModalsLabel2: { fontWeight: '700' },
  bookingModalsRow: { justifyContent: 'center', marginTop: 18 },
  bookingModalsBox: { padding: 14, borderRadius: radius.md, backgroundColor: colors.surfaceAlt, marginBottom: 10 },
  bookingModalsRow2: { justifyContent: 'space-between' },
  bookingModalsLabel3: { fontWeight: '700', flex: 1 },
  bookingModalsMuted: { color: colors.textMuted, marginTop: 6 },
  bookingModalsRow3: { alignItems: 'flex-start' },
  bookingModalsFill: { flex: 1 },
  bookingModalsBlock: { alignItems: 'center', gap: 6 },
  bookingModalsMuted2: { fontSize: 12, color: colors.textMuted },
  bookingModalsButton: { alignSelf: 'center', marginTop: 16 },
  bookingModalsBox2: {
    width: 140,
    height: 96,
    borderRadius: radius.md,
    backgroundColor: colors.ink3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookingModalsText2: { textAlign: 'center', marginBottom: 16 },
  bookingModalsButton2: { alignSelf: 'center', marginTop: 20 },
  bookingModalsBlock2: { marginBottom: 16 },
  bookingModalsMuted3: { color: colors.textMuted, marginTop: 6, padding: 12, backgroundColor: colors.surfaceAlt, borderRadius: radius.sm },
  bookingModalsLabel4: { fontWeight: '700', marginBottom: 8 },
  bookingModalsBox3: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, backgroundColor: colors.brandSoft },
  bookingModalsLabel5: { color: colors.brandDeep, fontWeight: '600', fontSize: 12 },
});

/* ---- features/partners.tsx ---- */
export const partners = StyleSheet.create({
  partnerModalsBlock: { alignItems: 'center', marginBottom: 14 },
  partnerModalsMuted: { marginTop: 14, color: colors.textMuted, fontSize: 12 },
  partnerModalsRow: { marginBottom: 14 },
  partnerModalsLabel: { fontWeight: '700' },
  partnerModalsBlock2: { height: 12 },
  partnerModalsBlock3: { gap: 18 },
  partnerModalsRow2: { justifyContent: 'space-between' },
  partnerModalsText: { fontSize: 15 },
  partnerManagementMuted: { color: colors.textSubtle },
});
