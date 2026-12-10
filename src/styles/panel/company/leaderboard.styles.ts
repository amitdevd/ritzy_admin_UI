/** Styles for app/(panel)/company/leaderboard.tsx */
import { StyleSheet } from 'react-native';
import { colors, radius } from '@/theme';

export const styles = StyleSheet.create({
  podiumRow: { alignItems: 'flex-end' },
  podiumGradient: { flex: 1, minWidth: 160, borderRadius: radius.lg, padding: 14, justifyContent: 'flex-end' },
  podiumTitle: { color: 'rgba(255,255,255,0.7)', fontWeight: '800' },
  podiumTitle2: { color: '#fff', fontWeight: '800', fontSize: 16 },
  podiumText: { color: '#fff' },
  leaderboardLabel: { fontWeight: '700' },
  leaderboardCard: { maxWidth: 640, gap: 16 },
  leaderboardLabel2: { flex: 1, fontSize: 16, fontWeight: '600' },
  leaderboardField: { width: 220 },
  leaderboardMuted: { color: colors.textMuted },
});
