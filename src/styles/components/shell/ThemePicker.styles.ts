/** Styles for components/shell/ThemePicker.tsx */
import { StyleSheet } from 'react-native';
import { colors, radius } from '@/theme';

export const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  card: { width: 150, borderRadius: radius.md, borderWidth: 2, overflow: 'hidden', backgroundColor: '#fff' },
  preview: { height: 88, flexDirection: 'row' },
  side: { width: 30, paddingTop: 10, paddingHorizontal: 6, gap: 5 },
  line: { height: 3, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.25)' },
  hero: { height: 26, borderRadius: 5 },
  tile: { flex: 1, height: 18, borderRadius: 4, borderWidth: 1, backgroundColor: '#fff' },
  btn: { height: 9, width: 44, borderRadius: 4 },
  label: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 8 },

  // moved from inline styles
  themePickerFill: { flex: 1, padding: 6, gap: 5 },
  themePickerRow: { flexDirection: 'row', gap: 4 },
  themePickerLabel: { fontWeight: '700', color: colors.text, flex: 1 },
});
