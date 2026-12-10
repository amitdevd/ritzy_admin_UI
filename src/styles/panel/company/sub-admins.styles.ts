/** Styles for app/(panel)/company/sub-admins.tsx */
import { StyleSheet } from 'react-native';
import { colors } from '@/theme';

export const styles = StyleSheet.create({
  subAdminsRow: { paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.border, justifyContent: 'space-between' },
  subAdminsLabel: { fontWeight: '600', flex: 1 },
  subAdminsBlock: { width: 16 },
  subAdminsTitle: { textAlign: 'center', marginTop: 14, color: colors.success, fontWeight: '800', fontSize: 16 },
  subAdminsTitle2: { fontWeight: '800', marginTop: 18, marginBottom: 8 },
  subAdminsRow2: { paddingVertical: 8, justifyContent: 'space-between' },
  subAdminsButton: { alignSelf: 'flex-end', marginTop: 16 },
});
