import React, { useState } from 'react';
import { Text } from 'react-native';
import { useRouter } from 'expo-router';
import { AuthCard } from '@/components/shell/AuthCard';
import { Button, Input, SuccessModal } from '@/components/ui';
import { styles } from '@/styles/auth/create-password.styles';

export default function CreatePassword() {
  const router = useRouter();
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [msg, setMsg] = useState<string | null>(null);
  const mismatch = !!b && a !== b;

  return (
    <AuthCard title="Create Password" subtitle="Use at least 8 characters, mixing letters, numbers and a symbol.">
      <Input label="New Password" icon="lock-closed-outline" secure value={a} onChangeText={setA} placeholder="New password" />
      <Input label="Confirm Password" icon="lock-closed-outline" secure value={b} onChangeText={setB} placeholder="Confirm password" />
      {mismatch && <Text style={styles.createPasswordText}>Passwords do not match.</Text>}
      <Button title="Create" size="lg" full disabled={mismatch} onPress={() => setMsg('Password Created Successfully!')} />
      <SuccessModal
        message={msg}
        onClose={() => {
          setMsg(null);
          router.replace('/login');
        }}
      />
    </AuthCard>
  );
}
