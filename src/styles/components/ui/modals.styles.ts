/** Styles for components/ui/modals.tsx */
import { StyleSheet } from 'react-native';
import { colors, font, radius } from '@/theme';

export const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: colors.overlay, alignItems: 'center', justifyContent: 'center', padding: 16 },
  sheet: { width: '100%', backgroundColor: '#fff', borderRadius: radius.xl, overflow: 'hidden' },
  topBar: { height: 4 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16 },
  title: { flex: 1, fontSize: 17, fontWeight: '700', color: colors.text, fontFamily: font.family },
  close: { width: 32, height: 32, borderRadius: 16, backgroundColor: colors.neutralChip, alignItems: 'center', justifyContent: 'center' },
  footer: { borderTopWidth: 1, borderTopColor: colors.border, padding: 16, flexDirection: 'row', justifyContent: 'flex-end', gap: 10 },
  body: { fontSize: 14, color: colors.text, lineHeight: 21, fontFamily: font.family },
  successIcon: { width: 76, height: 76, borderRadius: 38, alignItems: 'center', justifyContent: 'center' },

  // moved from inline styles
  appModalBlock: { width: '100%' },
  appModalScroll: { maxHeight: 620 },
  appModalContent: { padding: 20, paddingTop: 4 },
  successModalBlock: { width: '100%', maxWidth: 380 },
  successModalBlock2: { alignItems: 'center', padding: 32 },
  successModalBlock3: { alignItems: 'center', justifyContent: 'center' },
  successModalText: { textAlign: 'center', marginTop: 18 },
  confirmModalRow: { justifyContent: 'flex-end', marginTop: 22 },
  reasonModalText: { marginBottom: 14 },
  reasonModalLabel: { fontWeight: '700', marginBottom: 10 },
  reasonModalField: { marginTop: 12 },
  reasonModalButton: { alignSelf: 'center', marginTop: 20 },
  sendMessageModalBlock: { gap: 14 },
  sendMessageModalButton: { alignSelf: 'flex-end' },
});
