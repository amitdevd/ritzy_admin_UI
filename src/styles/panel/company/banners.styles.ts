/** Styles for app/(panel)/company/banners.tsx */
import { StyleSheet } from 'react-native';
import { colors } from '@/theme';

export const styles = StyleSheet.create({
  bannersGradient: { width: 170, height: 64, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  bannersBlock: { gap: 14 },
  bannersField: { flex: 1 },
  bannersMuted: { fontWeight: '600', color: colors.textMuted, fontSize: 12 },
  bannersButton: { alignSelf: 'flex-end' },
});
