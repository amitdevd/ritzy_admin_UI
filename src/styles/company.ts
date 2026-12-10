/** Styles: Company management pages */
import { StyleSheet } from 'react-native';
import { colors, radius } from '@/theme';

/* ---- app/(panel)/company/account.tsx ---- */
export const account = StyleSheet.create({
  accountCard: { gap: 16 },
  accountTitle: { fontSize: 20, fontWeight: '800' },
  accountMuted: { color: colors.textMuted },
  accountCard2: { gap: 12 },
  accountTitle2: { fontSize: 16, fontWeight: '800' },
  accountTitle3: { color: colors.success, fontWeight: '800', textAlign: 'center' },
  accountBlock: { gap: 14 },
});

/* ---- app/(panel)/company/banners.tsx ---- */
export const banners = StyleSheet.create({
  bannersGradient: { width: 170, height: 64, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  bannersBlock: { gap: 14 },
  bannersField: { flex: 1 },
  bannersMuted: { fontWeight: '600', color: colors.textMuted, fontSize: 12 },
  bannersButton: { alignSelf: 'flex-end' },
});

/* ---- app/(panel)/company/cms.tsx ---- */
export const cms = StyleSheet.create({
  cmsCard: { gap: 14 },
  cmsRow: { justifyContent: 'flex-end' },
  cmsBlock: { minHeight: 260 },
  cmsBlock2: { gap: 8 },
  cmsTitle: { fontWeight: '800' },
  cmsCard2: { maxWidth: 520, gap: 14 },
  cmsCard3: { maxWidth: 620, gap: 14 },
  cmsLabel: { flex: 1, fontSize: 16, fontWeight: '600' },
  cmsField: { width: 200 },
  cmsBlock3: { minHeight: 140 },
  cmsButton: { alignSelf: 'flex-end', marginTop: 14 },
});

/* ---- app/(panel)/company/home-settings.tsx ---- */
export const homeSettings = StyleSheet.create({
  homeSettingsCard: { gap: 12, alignItems: 'center' },
  homeSettingsGradient: { width: '100%', height: 180, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  homeSettingsLabel: { color: '#fff', marginTop: 6, fontWeight: '700' },
  homeSettingsCard2: { gap: 18 },
  homeSettingsOption: { alignItems: 'center', gap: 8, padding: 14, borderRadius: radius.lg, borderWidth: 2, width: 120 },
  homeSettingsLabel2: { fontWeight: '700', fontSize: 12 },
  homeSettingsGradient2: { width: 54, height: 54, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
});

/* ---- app/(panel)/company/leaderboard.tsx ---- */
export const leaderboard = StyleSheet.create({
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

/* ---- app/(panel)/company/operational-area.tsx ---- */
export const operationalArea = StyleSheet.create({
  operationalAreaMuted: { color: colors.textSubtle },
  operationalAreaRow: { marginBottom: 12 },
  operationalAreaField: { flex: 1, minWidth: 260 },
  operationalAreaField2: { width: 140 },
  operationalAreaButton: { alignSelf: 'flex-end', marginTop: 12 },
});

/* ---- app/(panel)/company/penalty.tsx ---- */
export const penalty = StyleSheet.create({
  penaltyRow: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.border },
  penaltyRowFill: { flex: 1, minWidth: 260 },
  penaltyRowLabel: { fontSize: 14, fontWeight: '600' },
  penaltyRowMuted: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  penaltyRowField: { width: 220 },
  penaltyRowMuted2: { color: colors.textMuted, fontSize: 12 },
  penaltyBlock: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.border, gap: 10 },
  penaltyLabel: { fontWeight: '600' },
  penaltyMuted: { color: colors.textMuted, fontWeight: '400', fontSize: 12 },
  penaltyBox: { flex: 1, minWidth: 240, padding: 12, borderRadius: radius.md, backgroundColor: colors.surfaceAlt, gap: 8 },
  penaltyBox2: { flex: 1, minWidth: 260, padding: 14, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, gap: 8 },
});

/* ---- app/(panel)/company/reward-coins.tsx ---- */
export const rewardCoins = StyleSheet.create({
  fieldBlock: { gap: 4 },
  fieldText: { flex: 1, color: colors.text },
  field: { width: 160 },
  fieldMuted: { fontSize: 12, color: colors.textMuted },
  rewardCoinsBlock: { gap: 12 },
  rewardCoinsCard: { gap: 18 },
  rewardCoinsRow: { justifyContent: 'space-between' },
  rewardCoinsTitle: { fontSize: 22, fontWeight: '800' },
  rewardCoinsMuted: { color: colors.textMuted },
  rewardCoinsBlock2: { gap: 14 },
  rewardCoinsLabel: { fontWeight: '700', color: colors.brandDeep },
});

/* ---- app/(panel)/company/services.tsx ---- */
export const services = StyleSheet.create({
  servicesCard: { gap: 14 },
  servicesRow: { justifyContent: 'space-between' },
  servicesTitle: { fontSize: 20, fontWeight: '800' },
  servicesBox: {
    flexGrow: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    padding: 10,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
  },
  servicesLabel: { fontWeight: '600' },
});

/* ---- app/(panel)/company/sub-admins.tsx ---- */
export const subAdmins = StyleSheet.create({
  subAdminsRow: { paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.border, justifyContent: 'space-between' },
  subAdminsLabel: { fontWeight: '600', flex: 1 },
  subAdminsBlock: { width: 16 },
  subAdminsTitle: { textAlign: 'center', marginTop: 14, color: colors.success, fontWeight: '800', fontSize: 16 },
  subAdminsTitle2: { fontWeight: '800', marginTop: 18, marginBottom: 8 },
  subAdminsRow2: { paddingVertical: 8, justifyContent: 'space-between' },
  subAdminsButton: { alignSelf: 'flex-end', marginTop: 16 },
});

/* ---- app/(panel)/company/support.tsx ---- */
export const support = StyleSheet.create({
  supportMuted: { color: colors.textMuted },
  supportMuted2: { color: colors.textSubtle },
  supportButton: { alignSelf: 'center', marginTop: 16 },
  supportBox: { height: 320, borderRadius: radius.lg, backgroundColor: colors.ink3, alignItems: 'center', justifyContent: 'center' },
  supportText: { color: colors.textOnDarkMuted, marginTop: 8 },
});
