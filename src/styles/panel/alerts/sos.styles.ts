/** Styles for app/(panel)/alerts/sos.tsx */
import { StyleSheet } from 'react-native';
import { colors, radius } from '@/theme';

export const styles = StyleSheet.create({
  sosRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  sosMuted: { fontSize: 12, color: colors.textMuted },
  sosBox: { padding: 12, borderRadius: radius.md, backgroundColor: colors.surfaceAlt, marginBottom: 8 },
  sosLabel: { flex: 1, fontWeight: '600' },
  sosMuted2: { color: colors.textMuted },
  sosBlock: { height: 10 },
});
