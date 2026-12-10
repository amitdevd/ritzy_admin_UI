import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppModal, Badge, Button, CellAction, Column, DataTable, FilterBar, KeyValue, MapCanvas, Note, Page, PageHeader, Row, StatCard, StatusPill, exportCsv } from '@/components/ui';
import { BookingModal, BookingModals } from '@/features/bookingModals';
import { name, phone, sosAlerts } from '@/data/mock';
import { colors } from '@/theme';
import { styles } from '@/styles/panel/alerts/sos.styles';

type S = (typeof sosAlerts)[number];
type M = 'user' | 'driver' | 'contacts' | 'track' | null;

export default function Sos() {
  const [modal, setModal] = useState<M>(null);
  const [bm, setBm] = useState<BookingModal>(null);
  const [row, setRow] = useState<S | null>(null);
  const [playing, setPlaying] = useState<string | null>(null);
  const open = (m: M, r: S) => () => {
    setRow(r);
    setModal(m);
  };

  const columns: Column<S>[] = [
    { key: 'id', title: 'SOS Id', width: 90 },
    { key: 'bookingId', title: 'Booking Id', width: 100 },
    { key: 'dateTime', title: 'Booking Date & Time', width: 160, sortable: true },
    { key: 'raisedBy', title: 'Raised By', width: 100, render: (r) => <Badge label={r.raisedBy} tone={r.raisedBy === 'Customer' ? 'info' : 'brand'} /> },
    { key: 'user', title: 'User Details', width: 90, align: 'center', render: (r) => <CellAction icon="eye-outline" onPress={open('user', r)} /> },
    { key: 'driver', title: 'Driver Details', width: 90, align: 'center', render: (r) => <CellAction icon="eye-outline" onPress={open('driver', r)} /> },
    { key: 'ride', title: 'Ride Details', width: 90, render: (r) => <CellAction icon="chevron-forward" label="View" onPress={() => { setRow(r); setBm('trip'); }} /> },
    { key: 'contacts', title: 'Trusted Contacts', width: 100, align: 'center', render: (r) => <CellAction icon="people-outline" onPress={open('contacts', r)} /> },
    {
      key: 'voice',
      title: 'Voice Recording',
      width: 110,
      render: (r) => (
        <Pressable onPress={() => setPlaying(playing === r.id ? null : r.id)} style={styles.sosRow}>
          <Ionicons name={playing === r.id ? 'pause-circle' : 'play-circle'} size={26} color={colors.brand} />
          <Text style={styles.sosMuted}>0:{20 + (Number(r.id.slice(3)) % 30)}</Text>
        </Pressable>
      ),
    },
    { key: 'status', title: 'Status', width: 100, render: (r) => <StatusPill status={r.status} /> },
    { key: 'track', title: 'Track', width: 90, render: (r) => <Button title="Track" size="sm" icon="navigate" onPress={open('track', r)} /> },
  ];

  return (
    <Page>
      <PageHeader title="Safety & Incidents Management" subtitle="Live SOS alerts raised by customers, drivers and riders." />
      <Row wrap gap={12}>
        <StatCard accent label="Total SOS Generated" value={sosAlerts.length} icon="alert-circle-outline" />
        <StatCard label="Open" value={sosAlerts.filter((s) => s.status === 'Open').length} icon="warning-outline" />
        <StatCard label="Resolved" value={sosAlerts.filter((s) => s.status === 'Resolved').length} icon="shield-checkmark-outline" />
      </Row>
      <Note>SOS details are also sent to the admin contact number and the user's trusted contacts. The admin number is fixed during development.</Note>
      <FilterBar
        filters={[{ label: 'Raised By', options: ['All', 'Driver', 'Customer', 'Rider'] }]}
        right={<Button title="Export Report" icon="download-outline" variant="dark" size="sm" onPress={() => exportCsv('sos-report', columns, sosAlerts)} />}
      />
      <DataTable columns={columns} data={sosAlerts} />

      <AppModal visible={modal === 'user' || modal === 'driver'} onClose={() => setModal(null)} title="View Details" width={480}>
        <KeyValue
          rows={[
            [modal === 'driver' ? 'Rider / Driver Name' : 'Customer Name', modal === 'driver' ? name(7) : row?.name ?? ''],
            ['Mobile Number', row?.mobile ?? ''],
            ['Current Location', row?.location ?? ''],
          ]}
        />
      </AppModal>
      <AppModal visible={modal === 'contacts'} onClose={() => setModal(null)} title="View Trusted Contacts" width={460}>
        {[0, 1, 2].map((i) => (
          <Row key={i} gap={12} style={styles.sosBox}>
            <Ionicons name="person-circle" size={30} color={colors.brand} />
            <Text style={styles.sosLabel}>{name(i + 60)}</Text>
            <Text style={styles.sosMuted2}>{phone(i + 60)}</Text>
            <Ionicons name="call-outline" size={18} color={colors.success} />
          </Row>
        ))}
      </AppModal>
      <AppModal visible={modal === 'track'} onClose={() => setModal(null)} title={`Live location · ${row?.bookingId ?? ''}`} width={820}>
        <MapCanvas route height={380} pins={[{ x: 30, y: 60, kind: 'demand', label: 'SOS' }, { x: 70, y: 30, kind: 'driver', label: 'Driver' }]} />
        <View style={styles.sosBlock} />
        <Row gap={8}>
          <Button title="Call Police (112)" variant="danger" icon="call" />
          <Button title="Call User" variant="outline" icon="call-outline" />
          <Button title="Mark Resolved" variant="success" icon="checkmark" onPress={() => setModal(null)} />
        </Row>
      </AppModal>
      <BookingModals modal={bm} row={row ? { id: row.bookingId, customer: row.name, dateTime: row.dateTime } : null} onClose={() => setBm(null)} onDone={() => setBm(null)} />
    </Page>
  );
}
