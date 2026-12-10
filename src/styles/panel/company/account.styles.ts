/** Styles for app/(panel)/company/account.tsx */
import { StyleSheet } from 'react-native';
import { colors } from '@/theme';

export const styles = StyleSheet.create({
  accountCard: { gap: 16 },
  accountTitle: { fontSize: 20, fontWeight: '800' },
  accountMuted: { color: colors.textMuted },
  accountCard2: { gap: 12 },
  accountTitle2: { fontSize: 16, fontWeight: '800' },
  accountTitle3: { color: colors.success, fontWeight: '800', textAlign: 'center' },
  accountBlock: { gap: 14 },
});
