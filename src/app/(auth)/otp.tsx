import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { AuthCard, TextLink } from '@/components/shell/AuthCard';
import { Button, OtpInput } from '@/components/ui';
import { useAuth } from '@/context/auth';
import { styles } from '@/styles/auth/otp.styles';

type Flow = 'admin-login' | 'subadmin-2fa' | 'reset';

export default function Otp() {
  const router = useRouter();
  const { signIn } = useAuth();
  const { flow = 'admin-login' } = useLocalSearchParams<{ flow?: Flow }>();
  const [secs, setSecs] = useState(90);

  useEffect(() => {
    const t = setInterval(() => setSecs((x) => (x > 0 ? x - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, []);

  const submit = () => {
    if (flow === 'admin-login') router.push('/password');
    else if (flow === 'subadmin-2fa') {
      signIn('subadmin');
      router.replace('/dashboard');
    } else router.push('/create-password');
  };

  const subtitle =
    flow === 'subadmin-2fa'
      ? "Enter the 6-digit OTP sent to the super admin's registered mobile number."
      : '6-digit OTP has been sent to your registered mobile number / email id.';

  return (
    <AuthCard title="Enter OTP" subtitle={subtitle} onBack={() => router.back()}>
      <OtpInput />
      <View style={styles.otpRow}>
        <Text style={styles.otpMuted}>{secs > 0 ? `Resend in ${secs}s` : "Didn't receive it?"}</Text>
        <TextLink label="Resend OTP" onPress={() => setSecs(90)} />
      </View>
      <Button title="Submit" size="lg" full onPress={submit} />
    </AuthCard>
  );
}
