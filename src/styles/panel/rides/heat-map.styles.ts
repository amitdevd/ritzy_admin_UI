/** Styles for app/(panel)/rides/heat-map.tsx */
import { StyleSheet } from 'react-native';
import { colors, radius } from '@/theme';

export const styles = StyleSheet.create({
  heatMapBlock: { gap: 16 },
  heatMapCard: { gap: 10 },
  heatMapScroll: { maxHeight: 470 },
  heatMapBox: { padding: 12, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, gap: 8 },
  heatMapFill: { flex: 1 },
  heatMapLabel: { fontWeight: '700' },
  heatMapMuted: { fontSize: 12, color: colors.textMuted },
  heatMapFill2: { flex: 1, gap: 10 },
  heatMapRow: { justifyContent: 'space-between' },
});
