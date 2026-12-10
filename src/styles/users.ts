/** Styles: User management pages */
import { StyleSheet } from 'react-native';
import { colors, radius } from '@/theme';

/* ---- app/(panel)/users/chauffeurs.tsx ---- */
export const chauffeurs = StyleSheet.create({
  settingChipBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    height: 38,
    borderRadius: radius.sm,
    backgroundColor: colors.brandSoft,
  },
  settingChipLabel: { fontSize: 12, color: colors.brandDeep, fontWeight: '600' },
  settingChipField: { width: 80 },
  settingChipTitle: { fontWeight: '800', color: colors.text },
  createWizardBlock: { alignItems: 'center', gap: 16, paddingVertical: 10 },
  createWizardMuted: { color: colors.textMuted, textAlign: 'center' },
  createWizardMuted2: { color: colors.textMuted },
  createWizardBlock2: { gap: 14 },
  createWizardBlock3: { alignItems: 'center' },
  createWizardButton: { alignSelf: 'flex-end' },
  createWizardBlock4: { gap: 16 },
  createWizardLabel: { fontWeight: '700', fontSize: 15 },
  createWizardOption: { flex: 1, padding: 22, borderRadius: radius.lg, borderWidth: 2, alignItems: 'center', gap: 10 },
  createWizardLabel2: { fontWeight: '700' },
  dutyHoursBox: { padding: 14, borderRadius: radius.md, backgroundColor: colors.brandSoft },
  dutyHoursTitle: { fontWeight: '800', color: colors.brandDeep },
  dutyHoursText: { marginTop: 4 },
  dutyHoursBlock: { gap: 12 },
});

/* ---- app/(panel)/users/customers.tsx ---- */
export const customers = StyleSheet.create({
  countEyeLabel: { fontWeight: '700' },
  customersBlock: { gap: 14 },
  customersButton: { alignSelf: 'flex-end' },
  customersBox: { padding: 12, borderRadius: radius.md, backgroundColor: colors.surfaceAlt, marginBottom: 10 },
  customersBox2: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: colors.brandSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  customersFill: { flex: 1 },
  customersMuted: { color: colors.textMuted, fontSize: 12 },
  customersLabel: { fontWeight: '600', color: colors.brandDeep },
  customersRow: { paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: colors.border },
  customersText: { flex: 1, fontSize: 16 },
  customersTitle: { fontSize: 18, fontWeight: '800' },
});
