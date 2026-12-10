import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { Button, Card, Input, Page, PageHeader, Row, SectionTitle, SuccessModal, Tabs } from '@/components/ui';
import { styles } from '@/styles/panel/company/penalty.styles';

const TABS = ['Driver Penalty', 'Chauffeur Penalty'] as const;

function PenaltyRow({ label, value, edit, hint }: { label: string; value: string; edit: boolean; hint?: string }) {
  return (
    <Row wrap gap={14} style={styles.penaltyRow}>
      <View style={styles.penaltyRowFill}>
        <Text style={styles.penaltyRowLabel}>{label}</Text>
        {!!hint && <Text style={styles.penaltyRowMuted}>{hint}</Text>}
      </View>
      <Input defaultValue={value} editable={edit} keyboardType="numeric" containerStyle={styles.penaltyRowField} right={<Text style={styles.penaltyRowMuted2}>₹</Text>} />
    </Row>
  );
}

export default function Penalty() {
  const [tab, setTab] = useState<(typeof TABS)[number]>('Driver Penalty');
  const [edit, setEdit] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const driver = tab === 'Driver Penalty';
  const who = driver ? 'driver' : 'chauffeur';

  return (
    <Page>
      <PageHeader
        title="Penalty Management"
        subtitle="Charges applied automatically when rules are broken."
        actions={<Button title={edit ? 'Save' : 'Edit'} icon={edit ? 'checkmark' : 'pencil'} variant={edit ? 'primary' : 'secondary'} onPress={() => { if (edit) setMsg('Penalties updated!'); setEdit(!edit); }} />}
      />
      <Tabs tabs={TABS} value={tab} onChange={setTab} />
      <Card>
        <PenaltyRow edit={edit} label={driver ? 'Early checkout less than 2 hours after check-in without any ride' : 'Early checkout (before assigned duty time)'} value={driver ? '99' : '499'} />
        <PenaltyRow edit={edit} label={`${driver ? 'Driver' : 'Chauffeur'} going to do an offline ride`} value="499" />
        <View style={styles.penaltyBlock}>
          <Text style={styles.penaltyLabel}>
            SPN (Safety Policy Note) <Text style={styles.penaltyMuted}>· applied if the customer answers Yes</Text>
          </Text>
          <Row wrap gap={14}>
            {[`Did the ${who} ask for extra money?`, `Did the ${who} ask to go offline?`].map((q) => (
              <View key={q} style={styles.penaltyBox}>
                <Text>{q}</Text>
                <Input defaultValue="249" editable={edit} keyboardType="numeric" right={<Text style={styles.penaltyRowMuted2}>₹</Text>} />
              </View>
            ))}
          </Row>
        </View>
        <PenaltyRow edit={edit} label="Deny duty if self-assigned" value="250" />
        <PenaltyRow edit={edit} label="UVP (Uniform Violation Penalty)" value="100" />
      </Card>
      <Card>
        <SectionTitle title="Rating Based Penalty" />
        <Row wrap gap={14}>
          <PenaltyBox edit={edit} title="First time received 3 stars or below" value="100" />
          <PenaltyBox edit={edit} title="Second time received 3 stars or below in the same week" value="Disqualify from leaderboard" />
        </Row>
      </Card>
      <SuccessModal message={msg} onClose={() => setMsg(null)} />
    </Page>
  );
}

function PenaltyBox({ title, value, edit }: { title: string; value: string; edit: boolean }) {
  return (
    <View style={styles.penaltyBox2}>
      <Text style={styles.penaltyLabel}>{title}</Text>
      <Input defaultValue={value} editable={edit} />
    </View>
  );
}
