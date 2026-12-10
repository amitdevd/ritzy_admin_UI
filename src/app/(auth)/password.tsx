import React from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { AuthCard, TextLink } from '@/components/shell/AuthCard';
import { Button, Input } from '@/components/ui';
import { useAuth } from '@/context/auth';
import { styles } from '@/styles/auth/password.styles';

export default function AdminPassword() {
  const router = useRouter();
  const { signIn } = useAuth();
  return (
    <AuthCard title="System Admin Sign in" subtitle="OTP verified. Enter your password to finish two-factor sign in." onBack={() => router.back()}>
      <Input label="Password" icon="lock-closed-outline" placeholder="Enter your password" secure />
      <View style={styles.adminPasswordBlock}>
        <TextLink label="Forgot Password?" onPress={() => router.push('/forgot?mode=mobile')} />
      </View>
      <Button
        title="Login"
        size="lg"
        full
        onPress={() => {
          signIn('admin');
          router.replace('/dashboard');
        }}
      />
    </AuthCard>
  );
}
