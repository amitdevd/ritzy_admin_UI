/** Styles for app/(panel)/company/operational-area.tsx */
import { StyleSheet } from 'react-native';
import { colors } from '@/theme';

export const styles = StyleSheet.create({
  operationalAreaMuted: { color: colors.textSubtle },
  operationalAreaRow: { marginBottom: 12 },
  operationalAreaField: { flex: 1, minWidth: 260 },
  operationalAreaField2: { width: 140 },
  operationalAreaButton: { alignSelf: 'flex-end', marginTop: 12 },
});
