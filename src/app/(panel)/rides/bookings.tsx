import React, { useState } from 'react';
import { Text, View } from 'react-native';
import {
  Badge, Button, CellAction, Column, DataTable, FilterBar, Page, PageHeader, Row, StatusPill, SuccessModal, Tabs, exportCsv,
} from '@/components/ui';
import { BookingModal, BookingModals } from '@/features/bookingModals';
import { bookings } from '@/data/mock';
import { colors } from '@/theme';
import { styles } from '@/styles/panel/rides/bookings.styles';

type B = (typeof bookings)[number];
const TABS = ['Active', 'Schedule', 'Past'] as const;

function Counter({ label, value, danger }: { label: string; value: number; danger?: boolean }) {
  return (
    <View style={[styles.counterBox, { borderColor: danger ? colors.danger : colors.border }]}>
      <Text style={styles.counterMuted}>{label}</Text>
      <Text style={[styles.counterTitle, { color: danger ? colors.danger : colors.text }]}>{value}</Text>
    </View>
  );
}

export default function Bookings() {
  const [tab, setTab] = useState<(typeof TABS)[number]>('Active');
  const [modal, setModal] = useState<BookingModal>(null);
  const [row, setRow] = useState<B | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const open = (m: BookingModal, r: B) => () => {
    setRow(r);
    setModal(m);
  };
  const eye = (m: BookingModal) => (r: B) => <CellAction icon="eye-outline" onPress={open(m, r)} />;

  const common: Column<B>[] = [
    { key: 'id', title: 'Booking Id', width: 100 },
    { key: 'dateTime', title: 'Booking Date & Time', width: 160, sortable: true },
    { key: 'tripType', title: 'Trip Type', width: 140 },
    { key: 'trip', title: 'Trip Details', width: 80, align: 'center', render: (r) => <CellAction icon="eye-outline" onPress={open(Number(r.id) % 4 === 0 && tab === 'Active' ? 'newPickup' : 'trip', r)} /> },
    { key: 'customer', title: 'Customer Name', width: 140 },
    { key: 'driver', title: 'Driver Name', width: 140, render: (r) => (r.driver ? <Text>{r.driver}</Text> : <Badge label="Not Assigned" tone="danger" />), value: (r) => r.driver },
    { key: 'driverId', title: 'DP ID', width: 80 },
    { key: 'carNumber', title: 'Car No', width: 130 },
    { key: 'bookingFor', title: 'Booking For', width: 110 },
    { key: 'amount', title: 'Booking Amount', width: 110, sortable: true, render: (r) => <Text>₹{r.amount}</Text>, value: (r) => r.amount },
    { key: 'payment', title: 'Payment Summary', width: 90, align: 'center', render: eye('payment') },
    { key: 'paymentMethod', title: 'Payment Method', width: 110 },
    { key: 'assignedBy', title: 'Ride Assigned By', width: 120 },
  ];

  const byTab: Record<(typeof TABS)[number], Column<B>[]> = {
    Active: [
      { key: 'dropme', title: 'View Drop Me', width: 90, align: 'center', render: eye('dropme') },
      { key: 'startOtp', title: 'Ride Start OTP', width: 100 },
      { key: 'endOtp', title: 'Ride End OTP', width: 100 },
      { key: 'safety', title: 'Safety Note', width: 80, align: 'center', render: eye('safety') },
      { key: 'images', title: 'View Images', width: 80, align: 'center', render: eye('images') },
      { key: 'status', title: 'Ride Status', width: 110, render: (r) => <StatusPill status={r.status} /> },
      { key: 'track', title: 'Track', width: 90, render: (r) => <CellAction icon="navigate-outline" label="Track" onPress={open('track', r)} /> },
      {
        key: 'actions',
        title: 'Actions',
        width: 340,
        render: (r) => (
          <Row gap={6}>
            <Button title="End Trip" size="sm" variant="success" onPress={open('end', r)} />
            <Button title="Cancel" size="sm" variant="danger" onPress={open('cancel', r)} />
            <Button title="Re-assign" size="sm" variant="dark" onPress={open('assign', r)} />
            <Button title="Message" size="sm" variant="secondary" onPress={open('message', r)} />
          </Row>
        ),
      },
    ],
    Schedule: [
      { key: 'scheduleStatus', title: 'Ride Status', width: 140, render: (r) => <StatusPill status={r.driver ? r.scheduleStatus : 'Driver Not Assigned'} /> },
      { key: 'reserved', title: 'Reserved Drivers', width: 90, align: 'center', render: eye('reserved') },
      {
        key: 'actions',
        title: 'Actions',
        width: 300,
        render: (r) => (
          <Row gap={6}>
            <Button title={r.driver ? 'Re-assign' : 'Assign'} size="sm" variant="dark" onPress={open('assign', r)} />
            <Button title="Cancel" size="sm" variant="danger" onPress={open('cancel', r)} />
            <Button title="Message" size="sm" variant="secondary" onPress={open('message', r)} />
          </Row>
        ),
      },
    ],
    Past: [
      { key: 'images', title: 'View Images', width: 80, align: 'center', render: eye('images') },
      { key: 'ratings', title: 'Ratings', width: 80, align: 'center', render: eye('ratings') },
      { key: 'pastStatus', title: 'Ride Status', width: 110, render: (r) => <StatusPill status={r.pastStatus} /> },
      { key: 'cancellationReason', title: 'Cancellation Reason', width: 180 },
      { key: 'penalty', title: 'Action on Driver', width: 140, render: (r) => (r.pastStatus === 'Cancelled' ? <Button title="Apply Penalty" size="sm" variant="outline" onPress={() => setMsg('Penalty applied to driver!')} /> : <Text style={styles.bookingsMuted}>N/A</Text>) },
    ],
  };

  const columns = [...common, ...byTab[tab]];
  const data = tab === 'Active' ? bookings.slice(0, 12) : tab === 'Schedule' ? bookings.slice(6, 20) : bookings;
  const unassigned = data.filter((b) => !b.driver).length;

  return (
    <Page>
      <PageHeader title="Driver & Chauffeur Booking Management" subtitle="Live, scheduled and past rides with assign, re-assign, cancel, track and end-ride controls." />
      <Tabs tabs={TABS} value={tab} onChange={setTab} />
      <FilterBar
        filters={[
          { label: 'Booking For', options: ['All', 'Driver', 'Chauffeur'] },
          { label: 'Created By', options: ['All', 'Customer', 'Sub Admin', 'Admin'] },
          { label: 'Booking Type', options: ['All', 'One Way', 'Round', 'Outstation One Way', 'Outstation Round', 'Routine'] },
          ...(tab === 'Schedule' ? [{ label: 'Assigned Status', options: ['All', 'Driver Assigned', 'Driver Not Assigned'] }] : []),
          ...(tab === 'Past' ? [{ label: 'Ride Status', options: ['All', 'Completed', 'Cancelled'] }] : []),
        ]}
        right={
          <>
            <Counter label="Total Rides" value={data.length} />
            {tab === 'Schedule' && <Counter label="Driver Not Assigned" value={unassigned} danger />}
            <Button title="Export" icon="download-outline" variant="dark" size="sm" onPress={() => exportCsv(`bookings-${tab}`, columns, data)} />
          </>
        }
      />
      <DataTable columns={columns} data={data} />
      <BookingModals modal={modal} row={row} onClose={() => setModal(null)} onDone={(m) => { setModal(null); setMsg(m); }} />
      <SuccessModal message={msg} onClose={() => setMsg(null)} />
    </Page>
  );
}
