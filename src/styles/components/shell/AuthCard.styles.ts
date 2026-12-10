/** Styles for components/shell/AuthCard.tsx */
import { StyleSheet } from 'react-native';
import { colors, radius } from '@/theme';

export const styles = StyleSheet.create({
  card: {
    width: '100%',
    maxWidth: 440,
    backgroundColor: '#fff',
    borderRadius: radius.xl,
    padding: 32,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  accent: { position: 'absolute', top: 0, left: 0, right: 0, height: 4 },
  back: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: colors.neutralChip,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  title: { fontSize: 26, fontWeight: '800', color: colors.text, letterSpacing: -0.5 },
  sub: { color: colors.textMuted, marginTop: 6, lineHeight: 20 },

  // moved from inline styles
  authCardBlock: { marginTop: 24, gap: 16 },
  textLinkLabel: { color: colors.brand, fontWeight: '700', fontSize: 13 },
});
