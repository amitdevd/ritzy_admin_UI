/** Styles for app/(panel)/company/home-settings.tsx */
import { StyleSheet } from 'react-native';
import { radius } from '@/theme';

export const styles = StyleSheet.create({
  homeSettingsCard: { gap: 12, alignItems: 'center' },
  homeSettingsGradient: { width: '100%', height: 180, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  homeSettingsLabel: { color: '#fff', marginTop: 6, fontWeight: '700' },
  homeSettingsCard2: { gap: 18 },
  homeSettingsOption: { alignItems: 'center', gap: 8, padding: 14, borderRadius: radius.lg, borderWidth: 2, width: 120 },
  homeSettingsLabel2: { fontWeight: '700', fontSize: 12 },
  homeSettingsGradient2: { width: 54, height: 54, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  homeSettingsTitle: { color: '#fff', fontWeight: '900', fontSize: 22 },
  homeSettingsTitle2: { fontSize: 11, letterSpacing: 2, fontWeight: '800' },
});
