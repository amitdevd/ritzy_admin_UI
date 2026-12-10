import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { Card, ConfirmModal, Grid, Page, PageHeader, Row, Toggle } from '@/components/ui';
import { styles } from '@/styles/panel/company/services.styles';

type Svc = { name: string; subs: string[] };
const SERVICES: Svc[] = [
  { name: 'One Way', subs: ['Instant', 'Self Pickup', 'Scheduled'] },
  { name: 'Round', subs: ['Instant', 'Self Pickup', 'Scheduled'] },
  { name: 'Outstation', subs: ['One Way', 'Round'] },
  { name: 'Routine', subs: ['One Way', 'Round'] },
  { name: 'Bike Taxi', subs: ['Drop Me', 'Customer Ride'] },
  { name: 'Chauffeur', subs: ['Scheduled'] },
];

export default function Services() {
  const [state, setState] = useState<Record<string, boolean>>({});
  const [pending, setPending] = useState<string | null>(null);
  const get = (k: string) => state[k] ?? true;
  const allOn = SERVICES.every((s) => get(s.name));
  const set = (k: string, v: boolean) => (v ? setState((s) => ({ ...s, [k]: true })) : setPending(k));

  return (
    <Page>
      <PageHeader
        title="Service Management"
        subtitle="Turn services and their booking modes on or off in the apps."
        actions={<Toggle label="All" value={allOn} onChange={(v) => setState(Object.fromEntries(SERVICES.map((s) => [s.name, v])))} />}
      />
      <Grid min={340}>
        {SERVICES.map((s) => (
          <Card key={s.name} style={[styles.servicesCard, { opacity: get(s.name) ? 1 : 0.6 }]}>
            <Row style={styles.servicesRow}>
              <Text style={styles.servicesTitle}>{s.name}</Text>
              <Toggle value={get(s.name)} onChange={(v) => set(s.name, v)} />
            </Row>
            <Row wrap gap={10}>
              {s.subs.map((sub) => {
                const k = `${s.name}:${sub}`;
                return (
                  <View key={k} style={styles.servicesBox}>
                    <Text style={styles.servicesLabel}>{sub}</Text>
                    <Toggle value={get(s.name) && get(k)} onChange={(v) => set(k, v)} />
                  </View>
                );
              })}
            </Row>
          </Card>
        ))}
      </Grid>
      <ConfirmModal
        visible={!!pending}
        title="Alert"
        danger
        message={`Are you sure you want to turn off ${pending?.replace(':', ' · ')} service?`}
        onClose={() => setPending(null)}
        onConfirm={() => {
          setState((s) => ({ ...s, [pending!]: false }));
          setPending(null);
        }}
      />
    </Page>
  );
}
