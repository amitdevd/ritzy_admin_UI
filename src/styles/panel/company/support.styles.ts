/** Styles for app/(panel)/company/support.tsx */
import { StyleSheet } from 'react-native';
import { colors, radius } from '@/theme';

export const styles = StyleSheet.create({
  supportMuted: { color: colors.textMuted },
  supportMuted2: { color: colors.textSubtle },
  supportButton: { alignSelf: 'center', marginTop: 16 },
  supportBox: { height: 320, borderRadius: radius.lg, backgroundColor: colors.ink3, alignItems: 'center', justifyContent: 'center' },
  supportText: { color: colors.textOnDarkMuted, marginTop: 8 },
});
