/** Styles: Login, OTP, password screens */
import { StyleSheet } from 'react-native';
import { colors } from '@/theme';

/* ---- app/(auth)/_layout.tsx ---- */
export const authLayout = StyleSheet.create({
  home: { position: 'absolute', top: 20, left: 24, flexDirection: 'row', alignItems: 'center', gap: 6, padding: 6, zIndex: 2 },
  homeText: { color: colors.brand, fontWeight: '700', fontSize: 13 },
  hero: { flex: 1, padding: 56, justifyContent: 'center', overflow: 'hidden' },
  orb1: { position: 'absolute', width: 420, height: 420, borderRadius: 210, backgroundColor: colors.glow, top: -120, right: -100 },
  orb2: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: 'rgba(255,255,255,0.05)',
    bottom: -80,
    left: -60,
  },
  logoCard: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderRadius: 24,
    paddingHorizontal: 22,
    paddingVertical: 14,
    marginBottom: 32,
  },
  heroTitle: { color: '#fff', fontSize: 38, fontWeight: '800', letterSpacing: -1 },
  heroSub: { color: 'rgba(255,255,255,0.78)', fontSize: 16, marginTop: 10, maxWidth: 440, lineHeight: 24 },
  featIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  formSide: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },

  // moved from inline styles
  authLayoutRow: { flex: 1, flexDirection: 'row', backgroundColor: colors.ink },
  authLayoutImage: { width: 260, height: 108 },
  authLayoutBlock: { gap: 12, marginTop: 28 },
  authLayoutRow2: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  authLayoutText: { color: 'rgba(255,255,255,0.88)', fontSize: 14 },
  authLayoutScroll: { flex: 1, backgroundColor: colors.bg },
  authLayoutImage2: { width: 200, height: 84, marginBottom: 20 },
  authLayoutBlock2: { width: '100%', alignItems: 'center' },
});

/* ---- app/(auth)/create-password.tsx ---- */
export const createPassword = StyleSheet.create({
  createPasswordText: { color: colors.danger, fontSize: 12 },
});

/* ---- app/(auth)/login.tsx ---- */
export const login = StyleSheet.create({
  loginBlock: { alignItems: 'flex-end', marginTop: -6 },
  loginMuted: { textAlign: 'center', color: colors.textSubtle, fontSize: 12 },
});

/* ---- app/(auth)/otp.tsx ---- */
export const otp = StyleSheet.create({
  otpRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  otpMuted: { color: colors.textMuted },
});

/* ---- app/(auth)/password.tsx ---- */
export const password = StyleSheet.create({
  adminPasswordBlock: { alignItems: 'flex-end', marginTop: -6 },
});
