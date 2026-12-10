import React, { useState } from 'react';
import { Text, View } from 'react-native';
import {
  AppModal, Badge, Button, Card, CellAction, Column, ConfirmModal, DataTable, DateField, Grid, Input, Note, Page, PageHeader, Row,
  Select, SuccessModal, Tabs, Toggle,
} from '@/components/ui';
import { name, phone, range } from '@/data/mock';
import { colors } from '@/theme';
import { styles } from '@/styles/panel/finance/fare.styles';

const TABS = ['Base Fare', 'Surge Pricing', 'Additional Charges'] as const;
const SERVICES = ['One Way', 'Round', 'Outstation One Way', 'Outstation Round', 'Routine', 'Bike Taxi'];
const SURGES = ['User Based', 'Time Based', 'Service Based', 'Location (Region) Based', 'Weather Based'] as const;
type Surge = (typeof SURGES)[number];

/* --------------------------------- Base fare -------------------------------- */

function BaseFare({ onMsg }: { onMsg: (m: string) => void }) {
  const [service, setService] = useState<string | null>(null);
  const [form, setForm] = useState(false);
  if (!service) {
    return (
      <DataTable
        serial
        data={SERVICES.map((s) => ({ s }))}
        columns={[
          { key: 's', title: 'Service Type', width: 260 },
          { key: 'v', title: 'View Pricing', width: 140, render: (r) => <Button title="View Pricing" size="sm" variant="secondary" icon="eye-outline" onPress={() => setService(r.s)} /> },
        ]}
      />
    );
  }
  return (
    <>
      <Row style={styles.baseFareRow}>
        <Row gap={10}>
          <Button title="Back" size="sm" variant="ghost" icon="arrow-back" onPress={() => setService(null)} />
          <Badge label={service} tone="brand" />
        </Row>
        <Button title="Add" icon="add" size="sm" onPress={() => setForm(true)} />
      </Row>
      <DataTable
        data={range(5).map((i) => ({ hours: i + 2, fare: 300 + i * 100, km: 3 }))}
        columns={[
          { key: 'hours', title: 'Usage Hours', width: 140 },
          { key: 'fare', title: 'Base Fare', width: 140, render: (r) => <Text>₹{r.fare}</Text> },
          { key: 'km', title: 'Per Km', width: 120, render: (r) => <Text>₹{r.km}</Text> },
          { key: 'a', title: 'Action', width: 90, render: () => <CellAction icon="create-outline" onPress={() => setForm(true)} /> },
        ]}
      />
      <AppModal visible={form} onClose={() => setForm(false)} title="Add Pricing" width={420}>
        <View style={styles.baseFareBlock}>
          <Input label="Usage Hours" keyboardType="numeric" defaultValue="3" />
          <Input label="Base Fare (₹)" keyboardType="numeric" />
          <Input label="Per Km (₹)" keyboardType="numeric" />
          <Button title="Add" full onPress={() => { setForm(false); onMsg('Pricing saved!'); }} />
        </View>
      </AppModal>
    </>
  );
}

/* ---------------------------------- Surge ----------------------------------- */

function PriceType() {
  return (
    <Row gap={10}>
      <Input label="Price Type" placeholder="In %" keyboardType="numeric" containerStyle={styles.priceTypeField} />
      <Input label=" " placeholder="₹ Flat" keyboardType="numeric" containerStyle={styles.priceTypeField} />
    </Row>
  );
}

function SurgeDetail({ type, onBack, onMsg }: { type: Surge; onBack: () => void; onMsg: (m: string) => void }) {
  const [applyAll, setApplyAll] = useState(true);
  const [form, setForm] = useState<'add' | 'edit' | 'all' | null>(null);
  const [del, setDel] = useState(false);
  const [on, setOn] = useState<Record<number, boolean>>({});
  const [users, setUsers] = useState<string[]>(['User 1', 'User 2']);
  const [regions, setRegions] = useState<string[]>(['Region 2']);
  const [state, setState] = useState('State 1');
  const [city, setCity] = useState('City 1');

  const actions = (i: number, canDelete = true) => (
    <Row gap={2}>
      <CellAction icon="create-outline" onPress={() => setForm('edit')} />
      {canDelete && <CellAction icon="trash-outline" color={colors.danger} onPress={() => setDel(true)} />}
      <Toggle value={on[i] ?? true} onChange={(v) => setOn((o) => ({ ...o, [i]: v }))} />
    </Row>
  );
  const pct = { key: 'pct', title: 'Price in (%)', width: 100 };
  const flat = { key: 'flat', title: 'Price (Flat)', width: 100 };

  const configs: Record<Surge, { columns: Column<any>[]; data: any[]; add: boolean }> = {
    'User Based': {
      add: true,
      data: range(5).map((i) => ({ i, user: name(i), mobile: phone(i), pct: '10%', flat: '₹100' })),
      columns: [{ key: 'user', title: 'User Name', width: 160 }, { key: 'mobile', title: 'Mobile Number', width: 130 }, pct, flat, { key: 'a', title: 'Action', width: 140, render: (r) => actions(r.i) }],
    },
    'Time Based': {
      add: true,
      data: range(5).map((i) => ({ i, sd: '15/01/2027', st: '12:00 AM', ed: '16/01/2027', et: '6:00 PM', pct: '10%', flat: '₹100' })),
      columns: [
        { key: 'sd', title: 'Start Date', width: 110 }, { key: 'st', title: 'Start Time', width: 100 }, { key: 'ed', title: 'End Date', width: 110 }, { key: 'et', title: 'End Time', width: 100 },
        pct, flat, { key: 'a', title: 'Action', width: 140, render: (r) => actions(r.i) },
      ],
    },
    'Service Based': {
      add: false,
      data: SERVICES.map((s, i) => ({ i, s, pct: '10%', flat: '₹100' })),
      columns: [{ key: 's', title: 'Service Name', width: 200 }, pct, flat, { key: 'a', title: 'Action', width: 110, render: (r) => actions(r.i, false) }],
    },
    'Location (Region) Based': {
      add: true,
      data: range(6).map((i) => ({ i, state: 'Uttar Pradesh', city: 'Noida', region: `Sector ${62 + i} (2 KM)`, pct: '10%', flat: '₹100' })),
      columns: [
        { key: 'state', title: 'State', width: 130 }, { key: 'city', title: 'City', width: 100 }, { key: 'region', title: 'Region Name', width: 160 },
        pct, flat, { key: 'a', title: 'Action', width: 140, render: (r) => actions(r.i) },
      ],
    },
    'Weather Based': {
      add: false,
      data: ['Fog', 'Rain', 'Heatwave', 'Thunderstorm'].map((w, i) => ({ i, w, pct: '10%', flat: '₹100' })),
      columns: [{ key: 'w', title: 'Weather Condition', width: 200 }, pct, flat, { key: 'a', title: 'Action', width: 110, render: (r) => actions(r.i, false) }],
    },
  };
  const cfg = configs[type];
  const allowAll = type !== 'Weather Based';

  return (
    <>
      <Row wrap style={styles.baseFareRow}>
        <Row gap={10}>
          <Button title="Back" size="sm" variant="ghost" icon="arrow-back" onPress={onBack} />
          <Badge label={type} tone="brand" />
        </Row>
        <Row gap={10}>
          {allowAll && (
            <Row gap={8} style={styles.surgeDetailBox}>
              <Text style={styles.surgeDetailLabel}>{type} Surge · Apply to All · 20% / ₹50</Text>
              <CellAction icon="pencil" onPress={() => setForm('all')} />
              <Toggle value={applyAll} onChange={setApplyAll} />
            </Row>
          )}
          {cfg.add && <Button title="Add" icon="add" size="sm" onPress={() => setForm('add')} />}
        </Row>
      </Row>
      <DataTable columns={cfg.columns} data={cfg.data} />

      <AppModal visible={!!form} onClose={() => setForm(null)} title={`${form === 'add' ? 'Add' : form === 'all' ? 'Edit All' : 'Edit'} ${type} Surge Price`} width={620}>
        <View style={styles.surgeDetailBlock}>
          <PriceType />
          {form !== 'all' && type === 'Time Based' && (
            <Grid min={220} gap={12}>
              <DateField label="Start Date" />
              <DateField label="Start Time" time />
              <DateField label="End Date" />
              <DateField label="End Time" time />
            </Grid>
          )}
          {form !== 'all' && type === 'User Based' && <Select label="Apply On · Select User" multi values={users} onChangeMulti={setUsers} options={['User 1', 'User 2', 'User 3', 'User 4']} />}
          {form !== 'all' && type === 'Location (Region) Based' && (
            <Grid min={160} gap={12}>
              <Select label="Select State" value={state} options={['State 1', 'State 2', 'State 3']} onChange={setState} />
              <Select label="Select City" value={city} options={['City 1', 'City 2', 'City 3']} onChange={setCity} />
              <Select label="Select Region" multi values={regions} onChangeMulti={setRegions} options={['Region 1', 'Region 2', 'Region 3', 'Region 4']} />
            </Grid>
          )}
          <Button title="Save" full onPress={() => { setForm(null); onMsg('Surge price saved!'); }} />
        </View>
      </AppModal>
      <ConfirmModal visible={del} danger message="Delete this surge rule?" confirmText="Delete" onClose={() => setDel(false)} onConfirm={() => { setDel(false); onMsg('Surge rule deleted!'); }} />
    </>
  );
}

function SurgePricing({ onMsg }: { onMsg: (m: string) => void }) {
  const [mode, setMode] = useState<'pct' | 'flat'>('pct');
  const [open, setOpen] = useState<Surge | null>(null);
  if (open) return <SurgeDetail type={open} onBack={() => setOpen(null)} onMsg={onMsg} />;
  return (
    <>
      <Card>
        <Row gap={30} wrap>
          <Toggle label="Percentage Fare (%)" value={mode === 'pct'} onChange={(v) => setMode(v ? 'pct' : 'flat')} />
          <Toggle label="Flat Fare" value={mode === 'flat'} onChange={(v) => setMode(v ? 'flat' : 'pct')} />
        </Row>
      </Card>
      <DataTable
        data={SURGES.map((s) => ({ s }))}
        columns={[
          { key: 's', title: 'Surge Pricing Type', width: 260 },
          { key: 'v', title: 'View Pricing', width: 140, render: (r) => <Button title="View Pricing" size="sm" variant="secondary" icon="eye-outline" onPress={() => setOpen(r.s)} /> },
        ]}
      />
    </>
  );
}

/* ---------------------------- Additional charges ---------------------------- */

function Additional({ onMsg }: { onMsg: (m: string) => void }) {
  const [edit, setEdit] = useState(false);
  const f = (label: string, ph = '₹') => <Input label={label} placeholder={ph} editable={edit} keyboardType="numeric" />;
  return (
    <Card style={styles.additionalCard}>
      <Row style={styles.additionalRow}>
        <Button title={edit ? 'Save' : 'Edit'} icon={edit ? 'checkmark' : 'pencil'} variant={edit ? 'primary' : 'secondary'} onPress={() => { if (edit) onMsg('Additional charges updated!'); setEdit(!edit); }} />
      </Row>
      <Grid min={240} gap={14}>
        {f('Extra KM')}
        {f('Extra Minutes')}
        {f('Platform Fee')}
        {f('GST', '5 %')}
        {f('No Show Charges')}
      </Grid>
      <Text style={styles.additionalTitle}>Night Travelling Charges</Text>
      <Grid min={200} gap={14}>
        <DateField label="Start Time" time />
        <DateField label="End Time" time />
        {f('Charges')}
      </Grid>
      <Text style={styles.additionalTitle}>Insurance Policy Charges</Text>
      <Grid min={240} gap={14}>
        {f('PA Insurance Charges')}
        {f('Car Insurance Charges')}
      </Grid>
    </Card>
  );
}

export default function Fare() {
  const [tab, setTab] = useState<(typeof TABS)[number]>('Base Fare');
  const [msg, setMsg] = useState<string | null>(null);
  return (
    <Page>
      <PageHeader title="Fare Management" subtitle="Base fare per service, five surge pricing types and additional charges." />
      <Tabs tabs={TABS} value={tab} onChange={setTab} />
      <Note>When a sub admin updates fares, surge pricing or additional charges, the super admin is notified of the change and who made it.</Note>
      {tab === 'Base Fare' && <BaseFare onMsg={setMsg} />}
      {tab === 'Surge Pricing' && <SurgePricing onMsg={setMsg} />}
      {tab === 'Additional Charges' && <Additional onMsg={setMsg} />}
      <SuccessModal message={msg} onClose={() => setMsg(null)} />
    </Page>
  );
}
