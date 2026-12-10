import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppModal, Button, Card, Checkbox, Input, Note, Page, PageHeader, Row, Select, SuccessModal, Tabs } from '@/components/ui';
import { name, range } from '@/data/mock';
import { colors } from '@/theme';
import { styles } from '@/styles/panel/alerts/notifications.styles';

const TABS = ['Received Notification', 'Sent Notification'] as const;
const LOREM = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.';
const TITLES = ['Fare updated by Sub Admin (Noida)', 'New driver registration pending', 'Commission changed: Driver 10% → 12%', 'Surge pricing updated: Rain', 'Support ticket escalated'];

function UserList({ title, kind }: { title: string; kind: string }) {
  const [sel, setSel] = useState<Record<number, boolean>>({ 0: true, 1: true, 3: true });
  const all = range(8).every((i) => sel[i]);
  return (
    <View style={styles.userListBox}>
      <Text style={styles.userListLabel}>{title}</Text>
      <Input icon="search" placeholder={`Search ${kind.toLowerCase()}`} />
      <Checkbox label="Select all" checked={all} onChange={(v) => setSel(Object.fromEntries(range(8).map((i) => [i, v])))} />
      <ScrollView style={styles.userListScroll}>
        {range(8).map((i) => (
          <Row key={i} style={styles.userListRow}>
            <Row gap={8}>
              <Ionicons name="person" size={14} color={colors.textMuted} />
              <Text>{name(i + (kind === 'Driver' ? 20 : 0))}</Text>
            </Row>
            <Checkbox checked={!!sel[i]} onChange={(v) => setSel((s) => ({ ...s, [i]: v }))} />
          </Row>
        ))}
      </ScrollView>
    </View>
  );
}

export default function Notifications() {
  const { width } = useWindowDimensions();
  const [tab, setTab] = useState<(typeof TABS)[number]>('Received Notification');
  const [read, setRead] = useState<Record<number, boolean>>({ 1: true, 2: true });
  const [compose, setCompose] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [userType, setUserType] = useState('All');

  return (
    <Page>
      <PageHeader
        title="Notification Management"
        subtitle="Alerts about sub-admin changes, plus notifications sent to users and drivers."
        actions={tab === 'Sent Notification' ? <Button title="Send Notification" icon="paper-plane-outline" onPress={() => setCompose(true)} /> : undefined}
      />
      <Tabs tabs={TABS} value={tab} onChange={setTab} />
      {tab === 'Received Notification' && <Note>A red dot marks an unread notification and a green tick marks a read one. Tap a notification to mark it read.</Note>}
      <Input icon="search" placeholder="Search notifications" />
      <View style={styles.notificationsBlock}>
        {range(6).map((i) => (
          <Pressable key={i} onPress={() => setRead((r) => ({ ...r, [i]: true }))}>
            <Card style={styles.notificationsCard}>
              <View style={styles.notificationsBox}>
                <Ionicons name={tab === 'Sent Notification' ? 'paper-plane' : 'notifications'} size={18} color={colors.brand} />
              </View>
              <View style={styles.notificationsFill}>
                <Row style={styles.notificationsRow}>
                  <Text style={styles.notificationsTitle}>{tab === 'Sent Notification' ? `Notification ${i + 1}` : TITLES[i % TITLES.length]}</Text>
                  {tab === 'Received Notification' &&
                    (read[i] ? <Ionicons name="checkmark-circle" size={18} color={colors.success} /> : <View style={styles.notificationsBox2} />)}
                </Row>
                <Text style={styles.notificationsMuted} numberOfLines={3}>{LOREM}</Text>
                <Text style={styles.notificationsMuted2}>11/11/2026 · 2:00 PM</Text>
              </View>
            </Card>
          </Pressable>
        ))}
      </View>

      <AppModal visible={compose} onClose={() => setCompose(false)} title="Select User Type" width={980}>
        <View style={[styles.notificationsBlock2, { flexDirection: width > 900 ? 'row' : 'column' }]}>
          <View style={styles.notificationsFill2}>
            <Select label="User Type" value={userType} options={['All', 'Customer', 'Driver', 'Chauffeur', 'Bike Rider']} onChange={setUserType} />
            <Row gap={8}>
              <Input label="Notification Title (English)" containerStyle={styles.notificationsFill} />
              <Input label="(Hindi)" containerStyle={styles.notificationsFill} />
            </Row>
            <Row gap={8}>
              <Input label="Description (English)" multiline containerStyle={styles.notificationsFill} />
              <Input label="(Hindi)" multiline containerStyle={styles.notificationsFill} />
            </Row>
          </View>
          <Row gap={12} style={styles.notificationsRow2} wrap>
            {(userType === 'All' || userType === 'Customer') && <UserList title="Users" kind="User" />}
            {userType !== 'Customer' && <UserList title={userType === 'All' ? 'Drivers' : `${userType}s`} kind="Driver" />}
          </Row>
        </View>
        <Text style={styles.notificationsMuted3}>The user list filters by the selected user type.</Text>
        <Row gap={8} style={styles.notificationsRow3}>
          <Button title="Send to Android" variant="outline" onPress={() => { setCompose(false); setMsg('Notification Sent'); }} />
          <Button title="Send to iOS" variant="outline" onPress={() => { setCompose(false); setMsg('Notification Sent'); }} />
          <Button title="Send to All" icon="paper-plane" onPress={() => { setCompose(false); setMsg('Notification Sent'); }} />
        </Row>
      </AppModal>
      <SuccessModal message={msg} onClose={() => setMsg(null)} />
    </Page>
  );
}
