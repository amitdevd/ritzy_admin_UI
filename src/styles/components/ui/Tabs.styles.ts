/** Styles for components/ui/Tabs.tsx */
import { StyleSheet } from 'react-native';
import { colors, font, radius } from '@/theme';

export const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    flexGrow: 1,
    backgroundColor: colors.neutralChip,
    borderRadius: radius.md,
    padding: 4,
    gap: 4,
    position: 'relative',
  },
  pill: { position: 'absolute', borderRadius: radius.sm, overflow: 'hidden' },
  tab: { flexGrow: 1, paddingVertical: 10, paddingHorizontal: 18, borderRadius: radius.sm, alignItems: 'center', zIndex: 1 },
  tabSm: { paddingVertical: 7, paddingHorizontal: 12 },
  text: { fontWeight: '600', color: colors.textMuted, fontSize: 13, fontFamily: font.family },

  // moved from inline styles
  tabsContent: { flexGrow: 1 },
  tabsBlock: { padding: 3 },
  tabsPressable: { backgroundColor: 'rgba(255,255,255,0.7)' },
  tabsText: { fontSize: 12 },
  tabsText2: { color: '#fff' },
});
