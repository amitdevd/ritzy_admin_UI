import React, { useState } from 'react';
import { Text, View } from 'react-native';
import {
  AppModal, Avatar, Badge, Button, CellAction, Column, DataTable, DocTiles, FilterBar, KeyValue, MapCanvas,
  ReasonModal, Row, SendMessageModal, Stars, StatusPill, SuccessModal, Tabs, Toggle, exportCsv,
} from '@/components/ui';
import { overlay } from '@/components/ui/motion';
import { partners, date, range } from '@/data/mock';
import { styles } from '@/styles/features/partners.styles';

export type Partner = (typeof partners)[number];
export type PartnerKind = 'driver' | 'rider' | 'chauffeur';
export type PartnerModal =
  | 'personal' | 'docs' | 'bank' | 'vehicle' | 'stats' | 'checkins' | 'track' | 'actions' | 'message' | 'reject' | 'duty' | null;

const DRIVER_DOCS = [
  { title: 'PAN Card', sides: ['Front'] },
  { title: 'Aadhaar Card', sides: ['Front', 'Rear'] },
  { title: 'Driving License', sides: ['Front', 'Rear'], expiry: '11/12/2030' },
  { title: 'PCC (Police Verification)', sides: ['Front'] },
];
const VEHICLE_DOCS = [
  { title: 'Vehicle RC', sides: ['Front'] },
  { title: 'Pollution Certificate (PUC)', sides: ['Front', 'Rear'], expiry: '11/12/2030' },
  { title: 'Vehicle Insurance', sides: ['Front', 'Rear'], expiry: '11/12/2030' },
  { title: 'Vehicle Image', sides: ['Front'] },
];

/** All detail popups for a driver / rider / chauffeur row. */
export function PartnerModals({
  kind,
  modal,
  row,
  onClose,
  onDone,
}: {
  kind: PartnerKind;
  modal: PartnerModal;
  row: Partner | null;
  onClose: () => void;
  onDone: (msg: string) => void;
}) {
  const [toggles, setToggles] = useState({ checkIn: true, dropMe: true, active: true });
  if (!row) return null;
  const isRider = kind === 'rider';
  const statsRows: [string, string][] = [
    ...(kind !== 'chauffeur' ? ([['Total Coupons Redeemed', '10']] as [string, string][]) : []),
    ['Total Income', '₹5,000'],
    ['Total Active Hours', '250 Hours'],
    ['Total Incentive', '₹500'],
    ['Total Referral Earnings', '₹500'],
    ['Total SPN', '5'],
    ['Total Wallet Balance', '₹200'],
    ['Total Bookings', '50'],
  ];

  return (
    <>
      <AppModal visible={modal === 'personal'} onClose={onClose} title="Personal Details" width={460}>
        <View style={styles.partnerModalsBlock}>
          <Avatar name={row.name} size={64} />
        </View>
        <KeyValue
          rows={[
            ['Name', row.name],
            ['DOB', '15/12/1999'],
            ["Mother's Name", 'Sunita Devi'],
            ["Father's Name", 'Ramesh Kumar'],
            ['Address', '122, Noida Sec 88, 201301 (UP)'],
            ['Mobile', row.mobile],
            ['Email', row.email],
          ]}
        />
      </AppModal>

      <AppModal visible={modal === 'docs'} onClose={onClose} title={`KYC Documents · ${row.name}`} width={820}>
        <DocTiles docs={DRIVER_DOCS} />
        <Text style={styles.partnerModalsMuted}>All documents are verified through the third-party KYC API.</Text>
      </AppModal>

      <AppModal visible={modal === 'vehicle'} onClose={onClose} title="Vehicle Details" width={820}>
        <Row style={styles.partnerModalsRow}>
          <Badge label={row.vehicle} tone="dark" icon={isRider ? 'bicycle' : 'car-sport'} />
          <Text style={styles.partnerModalsLabel}>{isRider ? 'Honda Shine · 2019' : 'Maruti Dzire · 2021'}</Text>
        </Row>
        <DocTiles docs={VEHICLE_DOCS} />
      </AppModal>

      <AppModal visible={modal === 'bank'} onClose={onClose} title="View Bank Details" width={440}>
        <KeyValue rows={[['Account Number', '1234567895'], ['Account Holder Name', row.name], ['Bank Name', 'AXIS'], ['IFSC Code', 'AXIS12456']]} />
      </AppModal>

      <AppModal visible={modal === 'stats'} onClose={onClose} title="View Stats" width={460}>
        <KeyValue rows={[...statsRows, ['Total Ratings', <Stars key="r" value={row.rating} />]]} />
      </AppModal>

      <AppModal visible={modal === 'checkins'} onClose={onClose} title="Check-In / Out History" width={720}>
        <FilterBar search={false} />
        <View style={styles.partnerModalsBlock2} />
        <DataTable
          pageSize={5}
          data={range(9).map((i) => ({ in: `${date(i)} 12:00 PM`, out: `${date(i)} 1:00 PM` }))}
          columns={[
            { key: 'in', title: 'Check-In Date & Time', width: 200 },
            { key: 'out', title: 'Check-Out Date & Time', width: 200 },
            { key: 'selfie', title: 'Selfie', width: 90, render: () => <CellAction icon="image-outline" /> },
          ]}
        />
      </AppModal>

      <AppModal visible={modal === 'track'} onClose={onClose} title={`${isRider ? 'Rider' : 'Driver'}: ${row.name} · ${row.id}`} width={820}>
        <MapCanvas route height={380} pins={[{ x: 24, y: 70, kind: 'pickup', label: 'Pickup' }, { x: 74, y: 26, kind: isRider ? 'bike' : 'driver', label: 'ETA 6 min' }]} />
      </AppModal>

      <AppModal visible={modal === 'actions'} onClose={onClose} title="Actions" width={420}>
        <View style={styles.partnerModalsBlock3}>
          <Row style={styles.partnerModalsRow2}>
            <Text style={styles.partnerModalsText}>Check In / Out</Text>
            <Toggle value={toggles.checkIn} onChange={(v) => setToggles((t) => ({ ...t, checkIn: v }))} />
          </Row>
          {kind === 'driver' && (
            <Row style={styles.partnerModalsRow2}>
              <Text style={styles.partnerModalsText}>Drop Me</Text>
              <Toggle value={toggles.dropMe} onChange={(v) => setToggles((t) => ({ ...t, dropMe: v }))} />
            </Row>
          )}
          <Row style={styles.partnerModalsRow2}>
            <Text style={styles.partnerModalsText}>Active / Inactive</Text>
            <Toggle value={toggles.active} onChange={(v) => setToggles((t) => ({ ...t, active: v }))} />
          </Row>
        </View>
      </AppModal>

      <SendMessageModal visible={modal === 'message'} to={row.name} onClose={onClose} onSend={() => onDone('Message Sent Successfully!')} />
      <ReasonModal visible={modal === 'reject'} title="Add Profile Rejection Reason" freeText onClose={onClose} onSubmit={() => onDone('Profile has been rejected successfully!')} />
    </>
  );
}

const view = (on: () => void) => <CellAction icon="eye-outline" onPress={on} />;

export function PartnerManagement({ kind }: { kind: 'driver' | 'rider' }) {
  const noun = kind === 'driver' ? 'Drivers' : 'Riders';
  const TABS = [`New Registration ${noun}`, `Approved ${noun}`, `Rejected ${noun}`] as const;
  const [tab, setTab] = useState<string>(TABS[0]);
  const [modal, setModal] = useState<PartnerModal>(null);
  const [row, setRow] = useState<Partner | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [checkAll, setCheckAll] = useState(true);
  const [dropAll, setDropAll] = useState(true);

  const open = (m: PartnerModal, r: Partner) => () => {
    setRow(r);
    setModal(m);
  };

  const base: Column<Partner>[] = [
    ...(tab === TABS[1] ? [{ key: 'id', title: 'DP ID', width: 90 }] : []),
    { key: 'name', title: kind === 'driver' ? 'Driver Name' : 'Rider Name', width: 150, sortable: true },
    { key: 'mobile', title: 'Mobile Number', width: 130 },
    { key: 'email', title: 'Email Id', width: 190 },
    { key: 'city', title: 'City', width: 100 },
    { key: 'regDate', title: 'Registration Date', width: 130, sortable: true },
    { key: 'personal', title: 'Personal Details', width: 100, align: 'center', render: (r) => view(open('personal', r)) },
    kind === 'driver'
      ? { key: 'transmission', title: 'Transmission Type', width: 120 }
      : { key: 'vehicle', title: 'Vehicle Details', width: 100, align: 'center', render: (r) => view(open('vehicle', r)), value: (r) => r.vehicle },
    { key: 'kyc', title: 'KYC', width: 70, align: 'center', render: (r) => view(open('docs', r)) },
    { key: 'bank', title: 'Bank Details', width: 90, align: 'center', render: (r) => view(open('bank', r)) },
  ];

  const tail: Column<Partner>[] =
    tab === TABS[0]
      ? [
          {
            key: 'profileStatus',
            title: 'Profile Verify Action',
            width: 170,
            render: (r) =>
              r.profileStatus === 'Pending' ? (
                <Row gap={6}>
                  <Button title="Verify" size="sm" variant="success" onPress={() => setMsg('Profile verified successfully!')} />
                  <Button title="Reject" size="sm" variant="danger" onPress={open('reject', r)} />
                </Row>
              ) : (
                <StatusPill status="Profile Verified" />
              ),
          },
          ...(kind === 'driver'
            ? [{
                key: 'trainingStatus',
                title: 'Training Verify Action',
                width: 170,
                render: (r: Partner) =>
                  r.profileStatus === 'Pending' ? (
                    <Text style={styles.partnerManagementMuted}>N/A</Text>
                  ) : (
                    <Row gap={6}>
                      <Button title="Verify" size="sm" variant="success" onPress={() => setMsg('Training verified successfully!')} />
                      <Button title="Reject" size="sm" variant="danger" onPress={open('reject', r)} />
                    </Row>
                  ),
              } as Column<Partner>]
            : []),
        ]
      : tab === TABS[1]
        ? [
            { key: 'stats', title: 'View Stats', width: 80, align: 'center', render: (r) => view(open('stats', r)) },
            { key: 'checkins', title: 'Check-In/Out History', width: 110, align: 'center', render: (r) => view(open('checkins', r)) },
            { key: 'rating', title: 'Ratings', width: 110, sortable: true, render: (r) => <Stars value={r.rating} size={12} /> },
            { key: 'msg', title: 'Send Message', width: 100, render: (r) => <Button title="Send" size="sm" variant="secondary" onPress={open('message', r)} /> },
            { key: 'track', title: `Track ${kind === 'driver' ? 'Driver' : 'Rider'}`, width: 100, render: (r) => <CellAction icon="navigate-outline" label="Track" onPress={open('track', r)} /> },
            { key: 'actions', title: 'Action', width: 100, render: (r) => <Button title="Actions" size="sm" onPress={open('actions', r)} /> },
          ]
        : [
            { key: 'rejectionType', title: 'Rejection Type', width: 140, render: (r) => <Badge label={r.rejectionType} tone="danger" /> },
            { key: 'rejectionReason', title: 'Rejection Reason', width: 220 },
            {
              key: 'reverify',
              title: 'Verify Action',
              width: 170,
              render: () => (
                <Row gap={6}>
                  <Button title="Verify" size="sm" variant="success" onPress={() => setMsg('Profile re-verified successfully!')} />
                </Row>
              ),
            },
          ];

  const columns = [...base, ...tail];
  const data = tab === TABS[0] ? partners.slice(0, 14) : tab === TABS[1] ? partners.slice(6, 28) : partners.slice(18, 26);

  return (
    <>
      <Tabs tabs={TABS} value={tab} onChange={setTab} />
      <FilterBar
        filters={[
          { label: 'City', options: ['All', 'City 1', 'City 2', 'City 3'] },
          ...(tab === TABS[1] ? [{ label: 'Ratings', options: ['High To Low', 'Low To High'] }] : []),
          ...(tab === TABS[2] ? [{ label: 'Rejection', options: ['All', 'Profile Reject', 'Training Reject'] }] : []),
        ]}
        right={
          <>
            {tab === TABS[1] && <Toggle label="Check-In/Out All" value={checkAll} onChange={setCheckAll} />}
            {tab === TABS[1] && kind === 'driver' && <Toggle label="Drop Me All" value={dropAll} onChange={setDropAll} />}
            <Button title="Generate Report" icon="download-outline" variant="dark" size="sm" onPress={() => exportCsv(`${kind}-${tab}`, columns, data)} />
          </>
        }
      />
      <DataTable columns={columns} data={data} />
      <PartnerModals kind={kind} modal={modal} row={row} onClose={() => setModal(null)} onDone={(m) => { setModal(null); setMsg(m); }} />
      <SuccessModal message={msg} onClose={() => setMsg(null)} />
    </>
  );
}


overlay(PartnerModals);
