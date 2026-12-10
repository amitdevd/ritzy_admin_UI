import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { Button, Card, Input, Note, Page, PageHeader, Row, SuccessModal, Tabs } from '@/components/ui';
import { styles } from '@/styles/panel/finance/commission.styles';

const TABS = ['Driver', 'Chauffeur', 'Bike Taxi Rider'] as const;

export default function Commission() {
  const [tab, setTab] = useState<(typeof TABS)[number]>('Driver');
  const [vals, setVals] = useState<Record<string, string>>({ Driver: '10', Chauffeur: '12', 'Bike Taxi Rider': '15' });
  const [edit, setEdit] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  return (
    <Page>
      <PageHeader title="Commission Management" subtitle="Platform commission taken from each completed ride." />
      <Tabs tabs={TABS} value={tab} onChange={(t) => { setTab(t); setEdit(false); }} />
      <Card style={styles.commissionCard}>
        <Row gap={16} style={styles.commissionRow}>
          <Input
            label="Commission Percentage (%)"
            value={vals[tab]}
            editable={edit}
            onChangeText={(v) => setVals((s) => ({ ...s, [tab]: v }))}
            keyboardType="numeric"
            containerStyle={styles.commissionField}
            right={<Text style={styles.commissionTitle}>%</Text>}
          />
          <Button title={edit ? 'Cancel' : 'Edit'} variant="secondary" icon="pencil" onPress={() => setEdit(!edit)} />
        </Row>
        <View style={styles.commissionBox}>
          <Text style={styles.commissionMuted}>On a ₹1,000 ride, Ritzy keeps</Text>
          <Text style={styles.commissionTitle2}>₹{(Number(vals[tab] || 0) * 10).toLocaleString('en-IN')}</Text>
        </View>
        <Button title="Save" disabled={!edit} onPress={() => { setEdit(false); setMsg('Commission updated!'); }} />
      </Card>
      <Note>When a sub admin changes a commission percentage, the super admin gets a notification about the update in the commission module, naming who made it.</Note>
      <SuccessModal message={msg} onClose={() => setMsg(null)} />
    </Page>
  );
}
