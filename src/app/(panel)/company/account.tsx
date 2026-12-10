import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { AppModal, Avatar, Button, Card, Grid, Input, KeyValue, Page, PageHeader, Row, SuccessModal } from '@/components/ui';
import { useAuth } from '@/context/auth';
import { ThemePicker } from '@/components/shell/ThemePicker';
import { styles } from '@/styles/panel/company/account.styles';

export default function Account() {
  const router = useRouter();
  const { user, signOut } = useAuth();
  const [pwd, setPwd] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [out, setOut] = useState(false);

  return (
    <Page>
      <PageHeader title="Account Settings" subtitle="Your profile, password and session." />
      <Grid min={380}>
        <Card style={styles.accountCard}>
          <Row gap={16}>
            <Avatar name={user?.name ?? 'Admin'} size={72} />
            <View>
              <Text style={styles.accountTitle}>{user?.name}</Text>
              <Text style={styles.accountMuted}>{user?.role === 'subadmin' ? 'Sub Admin' : 'Super Admin'}</Text>
              <Button title="Change Photo" size="sm" variant="ghost" icon="camera-outline" />
            </View>
          </Row>
          <Input label="Name" defaultValue={user?.name} />
          <Input label="Email I.D." defaultValue="admin@ritzy.app" />
          <Input label="Mobile Number" defaultValue="1234569874" />
          <Row gap={10}>
            <Button title="Save" onPress={() => setMsg('Profile saved!')} />
            <Button title="Change Password" variant="outline" icon="key-outline" onPress={() => setPwd(true)} />
          </Row>
        </Card>
        <Card style={styles.accountCard2}>
          <Text style={styles.accountTitle2}>Session</Text>
          <KeyValue rows={[['Last login date', '12/12/2026'], ['Last login time', '12:00'], ['Last logout date', '11/12/2026'], ['Last logout time', '18:00'], ['Location', 'Noida, UP']]} />
          <Text style={styles.accountTitle3}>Duration: 3 Hours</Text>
          <Button title="Logout" variant="danger" icon="log-out-outline" onPress={() => setOut(true)} />
        </Card>
      </Grid>
      <Card style={styles.accountCard2}>
        <Text style={styles.accountTitle2}>Appearance</Text>
        <Text style={styles.accountMuted}>Pick a colour theme for your panel. It is saved in this browser.</Text>
        <ThemePicker />
      </Card>

      <AppModal visible={pwd} onClose={() => setPwd(false)} title="Change Password" width={440}>
        <View style={styles.accountBlock}>
          <Input label="Old Password" secure />
          <Input label="New Password" secure />
          <Input label="Confirm Password" secure />
          <Button title="Save" full onPress={() => { setPwd(false); setMsg('Password changed!'); }} />
        </View>
      </AppModal>
      <SuccessModal message={msg} onClose={() => setMsg(null)} />
      <SuccessModal
        message={out ? 'Logged Out' : null}
        onClose={() => {
          setOut(false);
          signOut();
          router.replace('/login');
        }}
      />
    </Page>
  );
}
