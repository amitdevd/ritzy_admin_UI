import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  AppModal, Avatar, Button, CellAction, Column, ConfirmModal, DataTable, DateField, FilterBar, Grid, Input, Note, OtpInput,
  Page, PageHeader, Row, Stars, Stepper, SuccessModal, Tabs, Toggle, UploadBox, exportCsv,
} from '@/components/ui';
import { overlay } from '@/components/ui/motion';
import { Partner, PartnerModal, PartnerModals } from '@/features/partners';
import { partners, date, range } from '@/data/mock';
import { colors } from '@/theme';
import { styles } from '@/styles/panel/users/chauffeurs.styles';

const TABS = ['Admin Chauffeurs', 'Admin Bike Riders'] as const;

function SettingChip({ label, value }: { label: string; value: string }) {
  const [edit, setEdit] = useState(false);
  const [v, setV] = useState(value);
  return (
    <View style={styles.settingChipBox}>
      <Text style={styles.settingChipLabel}>{label}:</Text>
      {edit ? <Input value={v} onChangeText={setV} containerStyle={styles.settingChipField} onBlur={() => setEdit(false)} autoFocus /> : <Text style={styles.settingChipTitle}>{v}</Text>}
      <Pressable onPress={() => setEdit(!edit)} accessibilityLabel={`Edit ${label}`}>
        <Ionicons name={edit ? 'checkmark' : 'pencil'} size={14} color={colors.brand} />
      </Pressable>
    </View>
  );
}

function CreateWizard({ visible, bike, onClose, onDone }: { visible: boolean; bike: boolean; onClose: () => void; onDone: () => void }) {
  const steps = ['Personal Details', bike ? 'Vehicle Details' : 'Transmission Type', 'KYC'];
  const [step, setStep] = useState(0);
  const [otp, setOtp] = useState(false);
  const [trans, setTrans] = useState<'Manual' | 'Automatic'>('Manual');
  const close = () => {
    setStep(0);
    setOtp(false);
    onClose();
  };

  return (
    <AppModal visible={visible} onClose={close} title={otp ? 'OTP Verification' : `Create Ritzy ${bike ? 'bike rider' : 'chauffeur'} account in 3 steps`} width={760}>
      {otp ? (
        <View style={styles.createWizardBlock}>
          <Text style={styles.createWizardMuted}>A 6-digit OTP has been sent to the registered mobile number / email id.</Text>
          <OtpInput />
          <Text style={styles.createWizardMuted2}>Resend in 90 secs</Text>
          <Button title="Submit" onPress={() => { setOtp(false); setStep(1); }} />
        </View>
      ) : (
        <>
          <Stepper steps={steps} current={step} />
          {step === 0 && (
            <View style={styles.createWizardBlock2}>
              <View style={styles.createWizardBlock3}>
                <UploadBox label="Upload Profile Image" />
              </View>
              <Grid min={260} gap={14}>
                <Input label="Full Name" placeholder="Full name" />
                <Input label="Email Id" placeholder="Enter email id" />
                <Input label="Father's Name" placeholder="Enter father's name" />
                <Input label="Mother's Name" placeholder="Enter mother's name" />
                <DateField label="DOB" />
                <Input label="Mobile Number" placeholder="Enter mobile number" keyboardType="phone-pad" />
              </Grid>
              <Input label="Address" placeholder="House no, street, city, PIN" multiline />
              <Button title="Continue" onPress={() => setOtp(true)} style={styles.createWizardButton} />
            </View>
          )}
          {step === 1 && !bike && (
            <View style={styles.createWizardBlock4}>
              <Text style={styles.createWizardLabel}>Select Transmission Type</Text>
              <Row gap={16}>
                {(['Manual', 'Automatic'] as const).map((t) => (
                  <Pressable key={t} onPress={() => setTrans(t)} style={[styles.createWizardOption, { borderColor: trans === t ? colors.brand : colors.border, backgroundColor: trans === t ? colors.brandTint : '#fff' }]}>
                    <Ionicons name={t === 'Manual' ? 'git-network-outline' : 'flash-outline'} size={34} color={trans === t ? colors.brand : colors.textMuted} />
                    <Text style={styles.createWizardLabel2}>{t}</Text>
                  </Pressable>
                ))}
              </Row>
              <Button title="Continue" onPress={() => setStep(2)} style={styles.createWizardButton} />
            </View>
          )}
          {step === 1 && bike && (
            <View style={styles.createWizardBlock2}>
              <Input label="Add Vehicle Number" placeholder="UP 37 D 2548" right={<Ionicons name="checkmark-circle" size={18} color={colors.success} />} />
              <Note>Vehicle details are auto-verified through the API the client provides (UP 37 D 2548 · Honda Shine · 2019).</Note>
              <Row wrap gap={20}>
                <UploadBox label="Vehicle RC" />
                <UploadBox label="PUC (Pollution)" />
                <UploadBox label="Vehicle Image" />
                <UploadBox label="Vehicle Insurance" />
              </Row>
              <DateField label="PUC Expiry Date" />
              <Button title="Continue" onPress={() => setStep(2)} style={styles.createWizardButton} />
            </View>
          )}
          {step === 2 && (
            <View style={styles.createWizardBlock2}>
              <Row wrap gap={20}>
                <UploadBox label="PAN · Front" />
                <UploadBox label="Aadhaar · Front" />
                <UploadBox label="Aadhaar · Rear" />
                <UploadBox label="DL · Front" />
                <UploadBox label="DL · Rear" />
                <UploadBox label="PCC" />
              </Row>
              <DateField label="PCC Expiry Date" />
              <Note>All documents are verified through the third-party API.</Note>
              <Button title="Create Account" onPress={() => { close(); onDone(); }} style={styles.createWizardButton} />
            </View>
          )}
        </>
      )}
    </AppModal>
  );
}

function DutyHours({ visible, row, onClose, onDone }: { visible: boolean; row: Partner | null; onClose: () => void; onDone: () => void }) {
  const [adding, setAdding] = useState(false);
  return (
    <AppModal visible={visible} onClose={() => { setAdding(false); onClose(); }} title={adding ? 'Add Duty Hours' : `Weekly Duty Hours · ${row?.name ?? ''}`} width={adding ? 520 : 960}>
      {adding ? (
        <View style={styles.createWizardBlock2}>
          <Grid min={200} gap={12}>
            <DateField label="Select Duty Date From" />
            <DateField label="Select Duty Date To" />
            <DateField label="Shift Start Time" time />
            <DateField label="Shift End Time" time />
            <DateField label="Weekly Off (if any)" />
            <DateField label="Emergency Leave Apply (if any)" />
          </Grid>
          <View style={styles.dutyHoursBox}>
            <Text style={styles.dutyHoursTitle}>Preview</Text>
            <Text style={styles.dutyHoursText}>Date: 12/12/2026 – 19/12/2026 · Time: 6:00 AM to 6:00 PM (12 Hours)</Text>
          </View>
          <Button title="Save" onPress={() => { setAdding(false); onDone(); }} style={styles.createWizardButton} />
        </View>
      ) : (
        <View style={styles.dutyHoursBlock}>
          <FilterBar search={false} right={<Button title="Add" icon="add" size="sm" onPress={() => setAdding(true)} />} />
          <DataTable
            pageSize={5}
            data={range(6).map((i) => ({ from: date(i), to: date(i + 7), start: '12:00 PM', end: '12:00 AM', len: '12 Hours', off: i === 0 ? date(i + 3) : 'N/A', emergency: i === 0 ? date(i + 4) : 'N/A' }))}
            columns={[
              { key: 'from', title: 'Duty Date (From)', width: 120 },
              { key: 'to', title: 'Duty Date (To)', width: 120 },
              { key: 'start', title: 'Shift Start', width: 100 },
              { key: 'end', title: 'Shift End', width: 100 },
              { key: 'len', title: 'Shift Length', width: 100 },
              { key: 'off', title: 'Weekly Off', width: 100 },
              { key: 'emergency', title: 'Emergency Off', width: 110 },
              { key: 'actions', title: 'Action', width: 70, render: () => <CellAction icon="create-outline" onPress={() => setAdding(true)} /> },
            ]}
          />
        </View>
      )}
    </AppModal>
  );
}

overlay(CreateWizard);
overlay(DutyHours);

export default function Chauffeurs() {
  const [tab, setTab] = useState<(typeof TABS)[number]>('Admin Chauffeurs');
  const bike = tab === 'Admin Bike Riders';
  const [modal, setModal] = useState<PartnerModal>(null);
  const [row, setRow] = useState<Partner | null>(null);
  const [wizard, setWizard] = useState(false);
  const [del, setDel] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [checkAll, setCheckAll] = useState(true);
  const [enabled, setEnabled] = useState<Record<string, boolean>>({});

  const open = (m: PartnerModal, r: Partner) => () => {
    setRow(r);
    setModal(m);
  };
  const eye = (m: PartnerModal) => (r: Partner) => <CellAction icon="eye-outline" onPress={open(m, r)} />;

  const columns: Column<Partner>[] = [
    { key: 'id', title: 'DP ID', width: 90 },
    { key: 'name', title: bike ? 'Rider Name' : 'Chauffeur Name', width: 160, sortable: true, render: (r) => <Row gap={8}><Avatar name={r.name} size={26} /><Text>{r.name}</Text></Row>, value: (r) => r.name },
    { key: 'mobile', title: 'Mobile Number', width: 120 },
    { key: 'email', title: 'Email Id', width: 180 },
    { key: 'city', title: 'City', width: 90 },
    { key: 'regDate', title: 'Registration Date', width: 120 },
    { key: 'personal', title: 'Personal Details', width: 90, align: 'center', render: eye('personal') },
    bike
      ? { key: 'vehicle', title: 'Vehicle Details', width: 90, align: 'center', render: eye('vehicle'), value: (r) => r.vehicle }
      : { key: 'transmission', title: 'Transmission', width: 100 },
    { key: 'kyc', title: 'KYC', width: 60, align: 'center', render: eye('docs') },
    { key: 'stats', title: 'View Stats', width: 70, align: 'center', render: eye('stats') },
    { key: 'checkins', title: 'Check-In/Out History', width: 100, align: 'center', render: eye('checkins') },
    { key: 'rating', title: 'Ratings', width: 100, render: (r) => <Stars value={r.rating} size={12} /> },
    { key: 'duty', title: 'View Duty Hours', width: 90, align: 'center', render: eye('duty') },
    { key: 'msg', title: 'Send Message', width: 90, render: (r) => <Button title="Send" size="sm" variant="secondary" onPress={open('message', r)} /> },
    { key: 'track', title: bike ? 'Track Rider' : 'Track Chauffeur', width: 100, render: (r) => <CellAction icon="navigate-outline" label="Track" onPress={open('track', r)} /> },
    { key: 'actions', title: 'Action', width: 90, render: (r) => <Button title="Actions" size="sm" onPress={open('actions', r)} /> },
    {
      key: 'account',
      title: 'Account Actions',
      width: 140,
      render: (r) => (
        <Row gap={2}>
          <CellAction icon="create-outline" onPress={() => setWizard(true)} />
          <CellAction icon="trash-outline" color={colors.danger} onPress={() => setDel(true)} />
          <Toggle value={enabled[r.id] ?? r.active} onChange={(v) => setEnabled((e) => ({ ...e, [r.id]: v }))} />
        </Row>
      ),
    },
  ];
  const data = bike ? partners.slice(10, 26) : partners.slice(0, 20);

  return (
    <Page>
      <PageHeader
        title={bike ? 'Rider Management' : 'Chauffeur Management'}
        subtitle="Admin-employed chauffeurs and bike riders: onboarding, duty hours, attendance and tracking."
        actions={<Button title={bike ? 'Add Rider' : 'Add Chauffeur'} icon="add" onPress={() => setWizard(true)} />}
      />
      <Tabs tabs={TABS} value={tab} onChange={setTab} />
      <Row wrap gap={10}>
        <SettingChip label="Weekly Off" value="1" />
        <SettingChip label="Emergency Leaves (Monthly)" value="2" />
        <SettingChip label="Late Check-In Relaxation" value="15 min" />
      </Row>
      <FilterBar
        filters={[{ label: 'City', options: ['All', 'City 1', 'City 2', 'City 3'] }, { label: 'Ratings', options: ['High To Low', 'Low To High'] }]}
        right={
          <>
            <Toggle label="Check-In/Out All" value={checkAll} onChange={setCheckAll} />
            <Button title="Generate Report" icon="download-outline" variant="dark" size="sm" onPress={() => exportCsv(tab, columns, data)} />
          </>
        }
      />
      <DataTable columns={columns} data={data} />

      <PartnerModals kind={bike ? 'rider' : 'chauffeur'} modal={modal} row={row} onClose={() => setModal(null)} onDone={(m) => { setModal(null); setMsg(m); }} />
      <DutyHours visible={modal === 'duty'} row={row} onClose={() => setModal(null)} onDone={() => setMsg('Duty hours saved successfully!')} />
      <CreateWizard visible={wizard} bike={bike} onClose={() => setWizard(false)} onDone={() => setMsg(`${bike ? 'Rider' : 'Chauffeur'} account created successfully!`)} />
      <ConfirmModal visible={del} danger message="Delete this account? This cannot be undone." confirmText="Delete" onClose={() => setDel(false)} onConfirm={() => { setDel(false); setMsg('Account deleted successfully!'); }} />
      <SuccessModal message={msg} onClose={() => setMsg(null)} />
    </Page>
  );
}
