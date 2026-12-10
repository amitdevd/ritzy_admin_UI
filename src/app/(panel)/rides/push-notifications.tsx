import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { Button, Card, Grid, Input, Note, Page, PageHeader, Row, SuccessModal } from '@/components/ui';
import { styles } from '@/styles/panel/rides/push-notifications.styles';

const ACTIONS = [
  { name: 'Ride Reminder', content: 'Kaha jana hai aaj? Book your Ritzy ride now.' },
  { name: 'Offer Alert', content: 'Flat ₹100 off on your next ride. Use code RITZY100.' },
  { name: 'Wallet Top-up', content: 'Add money to your wallet for one-tap payments.' },
  { name: 'Rate Your Ride', content: 'How was your last trip? Rate your driver.' },
];

export default function PushNotifications() {
  const [msg, setMsg] = useState<string | null>(null);
  const [edit, setEdit] = useState<number | null>(null);
  return (
    <Page>
      <PageHeader title="Push Notification Shoot" subtitle="Four fixed actions. Admins can only edit the message content." />
      <Note>The four actions are fixed during development. Each one deep-links to its screen in the user app.</Note>
      <Grid min={420}>
        {ACTIONS.map((a, i) => (
          <Card key={a.name} style={styles.pushNotificationsCard}>
            <Row style={styles.pushNotificationsRow}>
              <View>
                <Text style={styles.pushNotificationsMuted}>ACTION NAME</Text>
                <Text style={styles.pushNotificationsTitle}>{a.name}</Text>
              </View>
              <Button title={edit === i ? 'Save' : 'Edit'} size="sm" variant={edit === i ? 'primary' : 'secondary'} icon={edit === i ? 'checkmark' : 'pencil'} onPress={() => { if (edit === i) setMsg('Notification content updated!'); setEdit(edit === i ? null : i); }} />
            </Row>
            <Input label="Notification Content" defaultValue={a.content} editable={edit === i} multiline />
            <Row gap={8}>
              <Button title="Send to Android" size="sm" variant="outline" onPress={() => setMsg('Notification Sent')} />
              <Button title="Send to iOS" size="sm" variant="outline" onPress={() => setMsg('Notification Sent')} />
              <Button title="Send to All" size="sm" icon="paper-plane" onPress={() => setMsg('Notification Sent')} />
            </Row>
          </Card>
        ))}
      </Grid>
      <SuccessModal message={msg} onClose={() => setMsg(null)} />
    </Page>
  );
}
