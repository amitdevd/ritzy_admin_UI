import React, { useState } from 'react';
import { Button, CellAction, Column, ConfirmModal, DataTable, FilterBar, Page, PageHeader, Stars, SuccessModal, exportCsv } from '@/components/ui';
import { BookingModal, BookingModals } from '@/features/bookingModals';
import { bookings } from '@/data/mock';
import { colors } from '@/theme';

type B = (typeof bookings)[number];

export default function Ratings() {
  const [modal, setModal] = useState<BookingModal>(null);
  const [row, setRow] = useState<B | null>(null);
  const [del, setDel] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const data = bookings.filter((b) => b.driver);

  const columns: Column<B>[] = [
    { key: 'id', title: 'Booking Id', width: 110 },
    { key: 'customer', title: 'Customer Name', width: 160 },
    { key: 'driver', title: 'Driver Name', width: 160 },
    { key: 'date', title: 'Date', width: 110, render: (r) => r.dateTime.split(' ')[0], value: (r) => r.dateTime.split(' ')[0] },
    { key: 'time', title: 'Time', width: 100, render: (r) => r.dateTime.split(' ').slice(1).join(' '), value: (r) => r.dateTime },
    { key: 'rating', title: 'Rating', width: 110, sortable: true, render: (r) => <Stars value={r.rating} size={12} /> },
    { key: 'view', title: 'View Ratings', width: 100, align: 'center', render: (r) => <CellAction icon="eye-outline" onPress={() => { setRow(r); setModal('ratings'); }} /> },
    { key: 'action', title: 'Action', width: 80, render: () => <CellAction icon="trash-outline" color={colors.danger} onPress={() => setDel(true)} /> },
  ];

  return (
    <Page>
      <PageHeader title="Rating & Review Management" subtitle="Ratings and reviews given by customers and drivers after each ride." />
      <FilterBar filters={[{ label: 'Select', options: ['All', 'User', 'Driver'] }]} right={<Button title="Export Report" icon="download-outline" variant="dark" size="sm" onPress={() => exportCsv('ratings', columns, data)} />} />
      <DataTable columns={columns} data={data} />
      <BookingModals modal={modal} row={row} onClose={() => setModal(null)} onDone={() => setModal(null)} />
      <ConfirmModal visible={del} danger message="Remove this review from the app?" confirmText="Remove" onClose={() => setDel(false)} onConfirm={() => { setDel(false); setMsg('Review removed!'); }} />
      <SuccessModal message={msg} onClose={() => setMsg(null)} />
    </Page>
  );
}
