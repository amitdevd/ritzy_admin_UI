import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { AuthCard, TextLink } from '@/components/shell/AuthCard';
import { Button, Input, Note, Tabs } from '@/components/ui';
import { styles } from '@/styles/auth/login.styles';

const MODES = ['Admin Login', 'Sub Admin'] as const;

export default function Login() {
  const router = useRouter();
  const [mode, setMode] = useState<(typeof MODES)[number]>('Admin Login');
  const [mobile, setMobile] = useState('');
  const isAdmin = mode === 'Admin Login';

  return (
    <AuthCard title={isAdmin ? 'System Admin Sign in' : 'Sub-Admin Sign in'} subtitle="Welcome back. Choose your role to continue.">
      <Tabs tabs={MODES} value={mode} onChange={setMode} />
      {isAdmin ? (
        <>
          <Input label="Mobile Number" icon="phone-portrait-outline" placeholder="Enter registered mobile number" keyboardType="phone-pad" value={mobile} onChangeText={setMobile} maxLength={10} />
          <Button title="Continue" size="lg" full onPress={() => router.push('/otp?flow=admin-login')} />
        </>
      ) : (
        <>
          <Input label="Email Id" icon="mail-outline" placeholder="Enter email id" keyboardType="email-address" autoCapitalize="none" />
          <Input label="Password" icon="lock-closed-outline" placeholder="Enter password" secure />
          <View style={styles.loginBlock}>
            <TextLink label="Forgot Password?" onPress={() => router.push('/forgot?mode=email')} />
          </View>
          <Button title="Continue" size="lg" full onPress={() => router.push('/otp?flow=subadmin-2fa')} />
          <Note>For 2FA, an OTP is sent to the super admin's mobile number. Ask the super admin for the OTP to finish signing in.</Note>
        </>
      )}
      <Text style={styles.loginMuted}>Demo build: any input is accepted.</Text>
    </AuthCard>
  );
}
