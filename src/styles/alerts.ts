/** Styles: SOS & notification pages */
import { StyleSheet } from 'react-native';
import { colors, radius } from '@/theme';

/* ---- app/(panel)/alerts/notifications.tsx ---- */
export const notifications = StyleSheet.create({
  userListBox: { flex: 1, minWidth: 220, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, padding: 10, gap: 8 },
  userListLabel: { fontWeight: '700' },
  userListScroll: { maxHeight: 220 },
  userListRow: { paddingVertical: 6, justifyContent: 'space-between' },
  notificationsBlock: { gap: 12 },
  notificationsCard: { flexDirection: 'row', gap: 14 },
  notificationsBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.brandSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationsFill: { flex: 1 },
  notificationsRow: { justifyContent: 'space-between' },
  notificationsTitle: { fontWeight: '800', flex: 1 },
  notificationsBox2: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.danger },
  notificationsMuted: { color: colors.textMuted, marginTop: 4, lineHeight: 20 },
  notificationsMuted2: { color: colors.textSubtle, fontSize: 11, marginTop: 8, alignSelf: 'flex-end' },
  notificationsBlock2: { gap: 16 },
  notificationsFill2: { flex: 1.2, gap: 12 },
  notificationsRow2: { flex: 1.4, alignItems: 'flex-start' },
  notificationsMuted3: { color: colors.textMuted, fontSize: 12, marginTop: 10 },
  notificationsRow3: { justifyContent: 'flex-end', marginTop: 14 },
});

/* ---- app/(panel)/alerts/sos.tsx ---- */
export const sos = StyleSheet.create({
  sosRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  sosMuted: { fontSize: 12, color: colors.textMuted },
  sosBox: { padding: 12, borderRadius: radius.md, backgroundColor: colors.surfaceAlt, marginBottom: 8 },
  sosLabel: { flex: 1, fontWeight: '600' },
  sosMuted2: { color: colors.textMuted },
  sosBlock: { height: 10 },
});
