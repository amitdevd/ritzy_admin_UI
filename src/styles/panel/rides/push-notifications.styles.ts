/** Styles for app/(panel)/rides/push-notifications.tsx */
import { StyleSheet } from 'react-native';
import { colors } from '@/theme';

export const styles = StyleSheet.create({
  pushNotificationsCard: { gap: 12 },
  pushNotificationsRow: { justifyContent: 'space-between' },
  pushNotificationsMuted: { fontSize: 11, color: colors.textMuted, fontWeight: '700', letterSpacing: 1 },
  pushNotificationsTitle: { fontSize: 16, fontWeight: '800', marginTop: 2 },
});
