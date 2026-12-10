import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppModal, Badge, Button, CellAction, Column, ConfirmModal, DataTable, FilterBar, Input, Note, Page, PageHeader, Row, SuccessModal, exportCsv } from '@/components/ui';
import { date, partners, range, time, transactions } from '@/data/mock';
import { colors } from '@/theme';
import { styles } from '@/styles/panel/finance/payout.styles';

const payouts = partners.slice(0, 20).map((p, i) => ({
  ...p,
  type: ['Driver', 'Chauffeur', 'Rider'][i % 3],
  income: 10000,
  commission: 2500,
  cashPending: i % 3 === 0 ? 1000 : 0,
  penaltyPending: i % 4 === 0 ? 200 : 0,
  incentive: 500,
  referral: 500,
  tip: 500,
  payoutPending: 4500 + i * 50,
}));
type P = (typeof payouts)[number];

export default function Payout() {
  const [limit, setLimit] = useState('1000');
  const [modal, setModal] = useState<'limit' | 'bookings' | 'history' | 'settle' | null>(null);
  const [row, setRow] = useState<P | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const inr = (k: keyof P) => (r: P) => <Text style={{ color: k === 'cashPending' || k === 'penaltyPending' ? (r[k] ? colors.danger : colors.textMuted) : colors.text }}>₹{String(r[k])}</Text>;

  const columns: Column<P>[] = [
    { key: 'id', title: 'DP Id', width: 90 },
    { key: 'type', title: 'Driver Type', width: 100, render: (r) => <Badge label={r.type} tone="brand" />, value: (r) => r.type },
    { key: 'name', title: 'Name', width: 140, sortable: true },
    { key: 'mobile', title: 'Phone Number', width: 120 },
    { key: 'income', title: 'Total Income', width: 100, render: inr('income') },
    { key: 'commission', title: 'Admin Commission', width: 110, render: inr('commission') },
    { key: 'cashPending', title: 'Cash Amount Pending', width: 120, render: inr('cashPending') },
    { key: 'penaltyPending', title: 'Penalty Pending', width: 100, render: inr('penaltyPending') },
    { key: 'incentive', title: 'Incentive Earning', width: 100, render: inr('incentive') },
    { key: 'referral', title: 'Referral Earning', width: 100, render: inr('referral') },
    { key: 'tip', title: 'Tip Earning', width: 90, render: inr('tip') },
    { key: 'payoutPending', title: 'Payout Pending', width: 110, sortable: true, render: (r) => <Text style={styles.payoutTitle}>₹{r.payoutPending}</Text>, value: (r) => r.payoutPending },
    { key: 'settle', title: 'Settle Payment', width: 100, render: (r) => <Button title="Settle" size="sm" variant="success" onPress={() => { setRow(r); setModal('settle'); }} /> },
    { key: 'bookings', title: 'View Booking Payments', width: 110, align: 'center', render: (r) => <CellAction icon="eye-outline" onPress={() => { setRow(r); setModal('bookings'); }} /> },
    { key: 'history', title: 'View Payout History', width: 110, align: 'center', render: (r) => <CellAction icon="time-outline" onPress={() => { setRow(r); setModal('history'); }} /> },
  ];

  return (
    <Page>
      <PageHeader
        title="Driver Payouts Payment"
        subtitle="Weekly settlements. Payouts refresh every Tuesday."
        actions={
          <Pressable onPress={() => setModal('limit')} style={styles.payoutOption}>
            <Text style={styles.payoutLabel}>Cash Commission Limit for Driver: ₹{limit}</Text>
            <Ionicons name="pencil" size={15} color={colors.brand} />
          </Pressable>
        }
      />
      <Note>Cash commission payment is blocked by default when the limit is reached. If any cash amount is pending, the driver must pay it first.</Note>
      <FilterBar dates={false} filters={[{ label: 'Filter By', options: ['All', 'Driver', 'Chauffeur', 'Bike Rider'] }]} right={<Button title="Export Report" icon="download-outline" variant="dark" size="sm" onPress={() => exportCsv('payouts', columns, payouts)} />} />
      <DataTable columns={columns} data={payouts} />

      <AppModal visible={modal === 'limit'} onClose={() => setModal(null)} title="Cash Limit For Driver" width={400}>
        <Input label="Amount (₹)" value={limit} onChangeText={setLimit} keyboardType="numeric" />
        <View style={styles.payoutBlock} />
        <Button title="Save" full onPress={() => { setModal(null); setMsg('Cash limit updated!'); }} />
      </AppModal>

      <AppModal visible={modal === 'bookings'} onClose={() => setModal(null)} title={`View Booking Details · ${row?.name ?? ''}`} width={1000}>
        <DataTable
          pageSize={6}
          data={transactions.slice(0, 12)}
          columns={[
            { key: 'txnId', title: 'Transaction Id', width: 130 },
            { key: 'bookingId', title: 'Booking Id', width: 90 },
            { key: 'date', title: 'Date', width: 100 },
            { key: 'time', title: 'Time', width: 80 },
            { key: 'customer', title: 'Customer Name', width: 130 },
            { key: 'method', title: 'Payment Method', width: 100 },
            { key: 'penaltyReason', title: 'Penalty Reason', width: 110 },
            { key: 'total', title: 'Total Amount', width: 90, render: (r) => <Text>₹{r.total}</Text> },
            { key: 'driverPayout', title: 'Driver Payout', width: 90, render: (r) => <Text>₹{r.driverPayout}</Text> },
            { key: 'commission', title: 'Admin Commission', width: 100, render: (r) => <Text>₹{r.commission}</Text> },
            { key: 'tip', title: 'Tip', width: 60, render: (r) => <Text>₹{r.tip}</Text> },
          ]}
        />
      </AppModal>

      <AppModal visible={modal === 'history'} onClose={() => setModal(null)} title={`View Payout Payments · ${row?.name ?? ''}`} width={820}>
        <DataTable
          pageSize={6}
          data={range(9).map((i) => ({ date: date(i), time: time(i), income: '₹400', incentive: '₹350', referral: '₹50', tip: '₹50' }))}
          columns={[
            { key: 'date', title: 'Date', width: 110 },
            { key: 'time', title: 'Time', width: 90 },
            { key: 'income', title: 'Income Amount', width: 120 },
            { key: 'incentive', title: 'Incentive Amount', width: 120 },
            { key: 'referral', title: 'Referrals Amount', width: 120 },
            { key: 'tip', title: 'Tip Amount', width: 100 },
          ]}
        />
      </AppModal>

      <ConfirmModal visible={modal === 'settle'} title="Settle Payment" message={`Settle ₹${row?.payoutPending ?? 0} for ${row?.name ?? ''}? Pending cash and penalties will be adjusted.`} confirmText="Settle" onClose={() => setModal(null)} onConfirm={() => { setModal(null); setMsg('Payment settled successfully!'); }} />
      <SuccessModal message={msg} onClose={() => setMsg(null)} />
    </Page>
  );
}
