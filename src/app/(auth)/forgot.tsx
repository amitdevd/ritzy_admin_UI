import React, { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { AuthCard } from '@/components/shell/AuthCard';
import { Button, Input, SuccessModal } from '@/components/ui';

export default function Forgot() {
  const router = useRouter();
  const { mode = 'mobile' } = useLocalSearchParams<{ mode?: 'email' | 'mobile' }>();
  const [msg, setMsg] = useState<string | null>(null);
  const isEmail = mode === 'email';

  return (
    <AuthCard title="Forgot Password" subtitle={isEmail ? 'Please enter your email id.' : 'Please enter your registered mobile number.'} onBack={() => router.back()}>
      {isEmail ? (
        <Input label="Email Id" icon="mail-outline" placeholder="Email id" keyboardType="email-address" autoCapitalize="none" />
      ) : (
        <Input label="Mobile Number" icon="phone-portrait-outline" placeholder="Mobile number" keyboardType="phone-pad" />
      )}
      <Button
        title="Send OTP"
        size="lg"
        full
        onPress={() => setMsg(`Password reset OTP sent to registered ${isEmail ? 'email id' : 'mobile number'}`)}
      />
      <SuccessModal
        message={msg}
        onClose={() => {
          setMsg(null);
          router.push('/otp?flow=reset');
        }}
      />
    </AuthCard>
  );
}
