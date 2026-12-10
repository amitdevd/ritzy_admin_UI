import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppModal, Button, CellAction, Column, DataTable, FilterBar, Input, Note, Page, PageHeader, Row, StatCard, StatusPill, SuccessModal, exportCsv } from '@/components/ui';
import { tickets } from '@/data/mock';
import { colors } from '@/theme';
import { styles } from '@/styles/panel/company/support.styles';

type T = (typeof tickets)[number];

export default function Support() {
  const [modal, setModal] = useState<'reject' | 'resolve' | 'attachment' | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  const columns: Column<T>[] = [
    { key: 'ticketId', title: 'Ticket Id', width: 90 },
    { key: 'dpId', title: 'DP Id', width: 90 },
    { key: 'contact', title: 'Contact No', width: 120 },
    { key: 'name', title: 'Driver Name', width: 140 },
    { key: 'dateTime', title: 'Date & Time', width: 160, sortable: true },
    { key: 'title', title: 'Title', width: 180 },
    { key: 'content', title: 'Content', width: 220 },
    { key: 'attachment', title: 'Attachment', width: 90, align: 'center', render: () => <CellAction icon="attach-outline" onPress={() => setModal('attachment')} /> },
    { key: 'resolveDate', title: 'Resolve Date', width: 110 },
    { key: 'status', title: 'Status', width: 100, render: (r) => <StatusPill status={r.status} /> },
    { key: 'resolveTime', title: 'Resolve Time', width: 100 },
    { key: 'note', title: 'Note', width: 120, render: (r) => <Text style={styles.supportMuted}>{r.status === 'Rejected' ? 'Invalid request' : r.status === 'Resolved' ? 'Refund issued' : '—'}</Text> },
    {
      key: 'actions',
      title: 'Action',
      width: 190,
      render: (r) =>
        r.status === 'Pending' ? (
          <Row gap={6}>
            <Button title="Resolve" size="sm" variant="success" onPress={() => setModal('resolve')} />
            <Button title="Reject" size="sm" variant="danger" onPress={() => setModal('reject')} />
          </Row>
        ) : (
          <Text style={styles.supportMuted2}>Closed</Text>
        ),
    },
  ];

  return (
    <Page>
      <PageHeader title="Support Ticket Management" subtitle="Tickets raised by drivers, chauffeurs and riders." />
      <Row wrap gap={12}>
        <StatCard accent label="Total Tickets" value={tickets.length} icon="chatbubbles-outline" />
        <StatCard label="Pending" value={tickets.filter((t) => t.status === 'Pending').length} icon="hourglass-outline" />
        <StatCard label="Resolved" value={tickets.filter((t) => t.status === 'Resolved').length} icon="checkmark-done-outline" />
        <StatCard label="Rejected" value={tickets.filter((t) => t.status === 'Rejected').length} icon="close-circle-outline" />
      </Row>
      <Note>Admins can view all support tickets and reject a ticket by giving a valid reason. The driver is notified in the app and sees the note in their ticket section.</Note>
      <FilterBar filters={[{ label: 'Status', options: ['All', 'Resolved', 'Pending', 'Rejected'] }]} right={<Button title="Export Report" icon="download-outline" variant="dark" size="sm" onPress={() => exportCsv('support-tickets', columns, tickets)} />} />
      <DataTable columns={columns} data={tickets} />

      <AppModal visible={modal === 'reject' || modal === 'resolve'} onClose={() => setModal(null)} title={modal === 'reject' ? 'Add Reason' : 'Resolve Ticket'} width={520}>
        <Input multiline placeholder={modal === 'reject' ? 'Reason for rejection (shown to the driver)…' : 'Resolution note (shown to the driver)…'} />
        <Button title="Submit" onPress={() => { setModal(null); setMsg(modal === 'reject' ? 'Ticket rejected!' : 'Ticket resolved!'); }} style={styles.supportButton} />
      </AppModal>
      <AppModal visible={modal === 'attachment'} onClose={() => setModal(null)} title="Attachment" width={620}>
        <View style={styles.supportBox}>
          <Ionicons name="image-outline" size={48} color={colors.brandBright} />
          <Text style={styles.supportText}>screenshot_payment.png</Text>
        </View>
      </AppModal>
      <SuccessModal message={msg} onClose={() => setMsg(null)} />
    </Page>
  );
}
