import React, { useState } from 'react';
import { Text, View } from 'react-native';
import {
  AppModal, Avatar, Button, CellAction, Checkbox, Column, ConfirmModal, DataTable, FilterBar, Grid, Input, KeyValue, Page, PageHeader,
  Row, Select, StatusPill, SuccessModal, Toggle, exportCsv,
} from '@/components/ui';
import { subAdmins } from '@/data/mock';
import { colors } from '@/theme';
import { styles } from '@/styles/panel/company/sub-admins.styles';

type S = (typeof subAdmins)[number];
const MODULES = ['User Management', 'Ride Management', 'Notification & SOS', 'Finance Management', 'Company Management'];

export default function SubAdmins() {
  const [modal, setModal] = useState<'modules' | 'track' | 'form' | 'delete' | null>(null);
  const [row, setRow] = useState<S | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [blocked, setBlocked] = useState<Record<string, boolean>>({});
  const [mods, setMods] = useState<Record<string, { view: boolean; actions: boolean }>>(
    Object.fromEntries(MODULES.map((m, i) => [m, { view: true, actions: i % 2 === 0 }])),
  );
  const [loc, setLoc] = useState('Noida');
  const open = (m: typeof modal, r: S | null) => () => {
    setRow(r);
    setModal(m);
  };

  const columns: Column<S>[] = [
    { key: 'name', title: 'Sub-Admin Name', width: 170, render: (r) => <Row gap={8}><Avatar name={r.name} size={28} /><Text>{r.name}</Text></Row>, value: (r) => r.name },
    { key: 'location', title: 'Location', width: 100 },
    { key: 'gst', title: 'GST No.', width: 170 },
    { key: 'email', title: 'Email Address', width: 180 },
    { key: 'contact', title: 'Contact Number', width: 120 },
    { key: 'rides', title: 'Rides Created', width: 100, sortable: true },
    { key: 'revenue', title: 'Revenue Generated', width: 120, sortable: true, render: (r) => <Text>₹{r.revenue.toLocaleString('en-IN')}</Text>, value: (r) => r.revenue },
    { key: 'status', title: 'Status', width: 90, render: (r) => <StatusPill status={blocked[r.id] ?? r.blocked ? 'Blocked' : 'Active'} /> },
    { key: 'modules', title: 'View Modules', width: 90, align: 'center', render: (r) => <CellAction icon="eye-outline" onPress={open('modules', r)} /> },
    { key: 'block', title: 'Block / Unblock', width: 100, render: (r) => <Toggle value={!(blocked[r.id] ?? r.blocked)} onChange={(v) => setBlocked((b) => ({ ...b, [r.id]: !v }))} /> },
    { key: 'track', title: 'Track', width: 70, align: 'center', render: (r) => <CellAction icon="time-outline" onPress={open('track', r)} /> },
    { key: 'cred', title: 'Send Credential', width: 100, align: 'center', render: () => <CellAction icon="paper-plane-outline" onPress={() => setMsg('Credentials sent to sub admin!')} /> },
    { key: 'edit', title: 'Edit', width: 60, render: (r) => <CellAction icon="create-outline" onPress={open('form', r)} /> },
    { key: 'delete', title: 'Delete', width: 70, render: (r) => <CellAction icon="trash-outline" color={colors.danger} onPress={open('delete', r)} /> },
  ];

  return (
    <Page>
      <PageHeader title="Sub Admin Management" subtitle="Area-wise sub admins with module-level view or action permissions." actions={<Button title="Add Sub-Admin" icon="person-add-outline" onPress={open('form', null)} />} />
      <FilterBar dates={false} filters={[{ label: 'Location', options: ['All', 'Noida', 'Delhi', 'Gurugram'] }]} right={<Button title="Export" icon="download-outline" variant="dark" size="sm" onPress={() => exportCsv('sub-admins', columns, subAdmins)} />} />
      <DataTable columns={columns} data={subAdmins} />

      <AppModal visible={modal === 'modules'} onClose={() => setModal(null)} title={`Modules · ${row?.name ?? ''}`} width={520}>
        {MODULES.map((m) => (
          <Row key={m} style={styles.subAdminsRow}>
            <Text style={styles.subAdminsLabel}>{m}</Text>
            <Checkbox label="View" checked={mods[m].view} onChange={(v) => setMods((s) => ({ ...s, [m]: { ...s[m], view: v } }))} />
            <View style={styles.subAdminsBlock} />
            <Checkbox label="Actions" checked={mods[m].actions} onChange={(v) => setMods((s) => ({ ...s, [m]: { ...s[m], actions: v } }))} />
          </Row>
        ))}
      </AppModal>

      <AppModal visible={modal === 'track'} onClose={() => setModal(null)} title="Session Tracking" width={420}>
        <KeyValue rows={[['Last Login Date', '12/12/2026'], ['Last Login Time', '12:00'], ['Last Logout Date', '12/12/2026'], ['Last Logout Time', '15:00'], ['Location', row?.location ?? '']]} />
        <Text style={styles.subAdminsTitle}>Duration · 3 Hours</Text>
      </AppModal>

      <AppModal visible={modal === 'form'} onClose={() => setModal(null)} title={row ? 'Edit Sub Admin' : 'Add Sub Admin'} width={760}>
        <Grid min={280} gap={14}>
          <Input label="First Name" defaultValue={row?.name.split(' ')[0]} />
          <Input label="Last Name" defaultValue={row?.name.split(' ')[1]} />
          <Input label="Email I.D." defaultValue={row?.email} />
          <Input label="Password" secure />
          <Input label="Mobile Number" defaultValue={row?.contact} />
          <Input label="Confirm Password" secure />
          <Select label="Location" value={loc} options={['Noida', 'Delhi', 'Gurugram', 'Ghaziabad']} onChange={setLoc} />
          <Input label="GST No." defaultValue={row?.gst} />
        </Grid>
        <Text style={styles.subAdminsTitle2}>Access Modules & Actions</Text>
        {MODULES.map((m) => (
          <Row key={m} style={styles.subAdminsRow2}>
            <Checkbox label={m} checked={mods[m].view} onChange={(v) => setMods((s) => ({ ...s, [m]: { ...s[m], view: v } }))} />
            <Row gap={16}>
              <Checkbox label="View only" checked={!mods[m].actions} onChange={(v) => setMods((s) => ({ ...s, [m]: { ...s[m], actions: !v } }))} />
              <Checkbox label="Add, Edit, Delete" checked={mods[m].actions} onChange={(v) => setMods((s) => ({ ...s, [m]: { ...s[m], actions: v } }))} />
            </Row>
          </Row>
        ))}
        <Button title={row ? 'Update' : 'Create Sub Admin'} onPress={() => { setModal(null); setMsg(row ? 'Sub admin updated!' : 'Sub admin created!'); }} style={styles.subAdminsButton} />
      </AppModal>

      <ConfirmModal visible={modal === 'delete'} danger message={`Remove ${row?.name ?? 'this sub admin'}?`} confirmText="Remove" onClose={() => setModal(null)} onConfirm={() => { setModal(null); setMsg('Subadmin removed!'); }} />
      <SuccessModal message={msg} onClose={() => setMsg(null)} />
    </Page>
  );
}
