/** Styles: Finance pages */
import { StyleSheet } from 'react-native';
import { colors, radius } from '@/theme';

/* ---- app/(panel)/finance/commission.tsx ---- */
export const commission = StyleSheet.create({
  commissionCard: { maxWidth: 640, gap: 18 },
  commissionRow: { alignItems: 'flex-end' },
  commissionField: { flex: 1 },
  commissionTitle: { fontWeight: '800', color: colors.brand },
  commissionBox: { padding: 14, borderRadius: 12, backgroundColor: colors.brandTint },
  commissionMuted: { color: colors.textMuted },
  commissionTitle2: { fontSize: 24, fontWeight: '800', color: colors.brand },
});

/* ---- app/(panel)/finance/fare.tsx ---- */
export const fare = StyleSheet.create({
  baseFareRow: { justifyContent: 'space-between' },
  baseFareBlock: { gap: 14 },
  priceTypeField: { flex: 1 },
  surgeDetailBox: { paddingHorizontal: 12, height: 38, borderRadius: 10, backgroundColor: colors.brandSoft },
  surgeDetailLabel: { fontSize: 12, fontWeight: '700', color: colors.brandDeep },
  surgeDetailBlock: { gap: 16 },
  additionalCard: { gap: 18 },
  additionalRow: { justifyContent: 'flex-end' },
  additionalTitle: { fontWeight: '800' },
});

/* ---- app/(panel)/finance/payout.tsx ---- */
export const payout = StyleSheet.create({
  payoutTitle: { fontWeight: '800', color: colors.brand },
  payoutOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    height: 40,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.brand,
    backgroundColor: '#fff',
  },
  payoutLabel: { fontWeight: '700' },
  payoutBlock: { height: 16 },
});

/* ---- app/(panel)/finance/revenue.tsx ---- */
export const revenue = StyleSheet.create({
  revenueOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    height: 40,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.brand,
    backgroundColor: '#fff',
  },
  revenueLabel: { fontWeight: '700' },
  revenueBlock: { height: 16 },
});
