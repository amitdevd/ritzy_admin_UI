/** Styles for features/partners.tsx */
import { StyleSheet } from 'react-native';
import { colors } from '@/theme';

export const styles = StyleSheet.create({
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
