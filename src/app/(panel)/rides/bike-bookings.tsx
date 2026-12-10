import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { Button, CellAction, Column, DataTable, FilterBar, Page, PageHeader, Row, StatusPill, SuccessModal, Tabs, exportCsv } from '@/components/ui';
import { BookingModal, BookingModals } from '@/features/bookingModals';
import { bikeBookings } from '@/data/mock';
import { styles } from '@/styles/panel/rides/bike-bookings.styles';

type B = (typeof bikeBookings)[number];
const TABS = ['Active', 'Schedule', 'Past'] as const;

export default function BikeBookings() {
  const [tab, setTab] = useState<(typeof TABS)[number]>('Active');
  const [modal, setModal] = useState<BookingModal>(null);
  const [row, setRow] = useState<B | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const open = (m: BookingModal, r: B) => () => {
    setRow(r);
    setModal(m);
  };
  const past = tab === 'Past';

  const columns: Column<B>[] = [
    { key: 'id', title: 'Booking Id', width: 100 },
    { key: 'dateTime', title: 'Booking Date & Time', width: 160, sortable: true },
    { key: 'rideType', title: 'Ride Type', width: 120 },
    { key: 'details', title: 'Ride Details', width: 90, align: 'center', render: (r) => <CellAction icon="eye-outline" onPress={open('rideDetails', r)} /> },
    { key: 'customer', title: 'Customer Name', width: 140 },
    { key: 'rider', title: 'Rider Name', width: 140 },
    { key: 'riderId', title: 'Rider Id', width: 100 },
    { key: 'bikeNumber', title: 'Bike Number', width: 130 },
    { key: 'fare', title: 'Booking Amount', width: 110, render: (r) => <Text>₹{r.fare}</Text>, value: (r) => r.fare },
    { key: 'payment', title: 'Payment Summary', width: 90, align: 'center', render: (r) => <CellAction icon="eye-outline" onPress={open('payment', r)} /> },
    { key: 'paymentMethod', title: 'Payment Method', width: 110 },
    ...(past
      ? [
          { key: 'ratings', title: 'Ratings', width: 80, align: 'center', render: (r: B) => <CellAction icon="star-outline" onPress={open('ratings', r)} /> } as Column<B>,
          { key: 'pastStatus', title: 'Ride Status', width: 110, render: (r: B) => <StatusPill status={r.pastStatus} /> } as Column<B>,
        ]
      : [
          { key: 'status', title: 'Ride Status', width: 110, render: (r: B) => <StatusPill status={r.status} /> } as Column<B>,
          { key: 'track', title: 'Track Rider', width: 100, render: (r: B) => <CellAction icon="navigate-outline" label="Track" onPress={open('track', r)} /> } as Column<B>,
          {
            key: 'actions',
            title: 'Actions',
            width: 280,
            render: (r: B) => (
              <Row gap={6}>
                <Button title="End Trip" size="sm" variant="success" onPress={open('end', r)} />
                <Button title="Cancel" size="sm" variant="danger" onPress={open('cancel', r)} />
                <Button title="Message" size="sm" variant="secondary" onPress={open('message', r)} />
              </Row>
            ),
          } as Column<B>,
        ]),
  ];
  const data = past ? bikeBookings : tab === 'Active' ? bikeBookings.slice(0, 10) : bikeBookings.slice(4, 12);
  const completed = data.filter((d) => d.pastStatus === 'Completed').length;

  return (
    <Page>
      <PageHeader title="Bike Taxi Booking Management" subtitle="Drop Me requests and customer bike rides: track, end, cancel and message." />
      <Tabs tabs={TABS} value={tab} onChange={setTab} />
      <FilterBar
        filters={[{ label: 'Ride Type', options: ['All', 'Drop Me', 'Customer Ride'] }]}
        right={
          <>
            {past ? (
              <>
                <Chip label="Total Rides Completed" value={completed} />
                <Chip label="Total Rides Cancelled" value={data.length - completed} />
              </>
            ) : (
              <Chip label="Total Rides" value={data.length} />
            )}
            <Button title="Export" icon="download-outline" variant="dark" size="sm" onPress={() => exportCsv(`bike-bookings-${tab}`, columns, data)} />
          </>
        }
      />
      <DataTable columns={columns} data={data} />
      <BookingModals bike modal={modal} row={row ? { id: row.id, customer: row.customer, dateTime: row.dateTime } : null} onClose={() => setModal(null)} onDone={(m) => { setModal(null); setMsg(m); }} />
      <SuccessModal message={msg} onClose={() => setMsg(null)} />
    </Page>
  );
}

function Chip({ label, value }: { label: string; value: number }) {
  return (
    <View style={styles.chipBox}>
      <Text style={styles.chipMuted}>{label}</Text>
      <Text style={styles.chipTitle}>{value}</Text>
    </View>
  );
}
