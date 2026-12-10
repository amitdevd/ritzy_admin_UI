/** Styles for app/(panel)/_layout.tsx */
import { StyleSheet } from 'react-native';
import { colors } from '@/theme';

export const styles = StyleSheet.create({
  panelLayoutRow: { flex: 1, flexDirection: 'row', backgroundColor: colors.ink },
  panelLayoutFill: { flex: 1, backgroundColor: colors.bg },
  panelLayoutFill2: { flex: 1 },
  panelLayoutPressable: { backgroundColor: colors.overlay },
  panelLayoutBlock: { height: '100%', width: 268 },
});
