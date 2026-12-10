import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppModal, Badge, Button, Column, DataTable, FilterBar, Input, Page, PageHeader, Row, StatCard, StatusPill, SuccessModal, Tabs, exportCsv } from '@/components/ui';
import { transactions } from '@/data/mock';
import { colors } from '@/theme';
import { styles } from '@/styles/panel/finance/revenue.styles';

type T = (typeof transactions)[number];
const TABS = ['Online Booking Payments', 'Cash Booking', 'Wallet Transaction Payments', 'Cash Commission Payments'] as const;
const inr = (k: keyof T) => (r: T) => <Text>₹{String(r[k])}</Text>;

export default function Revenue() {
  const [tab, setTab] = useState<(typeof TABS)[number]>('Online Booking Payments');
  const [limit, setLimit] = useState('499');
  const [edit, setEdit] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const cols: Record<(typeof TABS)[number], Column<T>[]> = {
    'Online Booking Payments': [
      { key: 'txnId', title: 'Transaction Id', width: 140 },
      { key: 'bookingId', title: 'Booking Id', width: 100 },
      { key: 'date', title: 'Date', width: 100, sortable: true },
      { key: 'time', title: 'Time', width: 90 },
      { key: 'driver', title: 'Driver Name', width: 140 },
      { key: 'customer', title: 'Customer Name', width: 140 },
      { key: 'customerNumber', title: 'Customer Number', width: 120 },
      { key: 'driverType', title: 'Driver Type', width: 100 },
      { key: 'bookingType', title: 'Booking Type', width: 110 },
      { key: 'total', title: 'Total Amount', width: 100, render: inr('total'), sortable: true },
      { key: 'driverPayout', title: 'Driver Payout', width: 100, render: inr('driverPayout') },
      { key: 'commission', title: 'Admin Commission', width: 110, render: inr('commission') },
      { key: 'gst', title: 'GST', width: 70, render: inr('gst') },
      { key: 'tip', title: 'Tip', width: 70, render: inr('tip') },
    ],
    'Cash Booking': [
      { key: 'bookingId', title: 'Booking Id', width: 100 },
      { key: 'date', title: 'Date', width: 100 },
      { key: 'time', title: 'Time', width: 90 },
      { key: 'driver', title: 'Driver Name', width: 140 },
      { key: 'customer', title: 'Customer Name', width: 140 },
      { key: 'customerNumber', title: 'Customer Number', width: 120 },
      { key: 'driverType', title: 'Driver Type', width: 100 },
      { key: 'bookingType', title: 'Booking Type', width: 110 },
      { key: 'total', title: 'Total Amount', width: 100, render: inr('total') },
      { key: 'driverPayout', title: 'Driver Payout', width: 100, render: inr('driverPayout') },
      { key: 'commission', title: 'Admin Commission', width: 110, render: inr('commission') },
      { key: 'gst', title: 'GST', width: 70, render: inr('gst') },
    ],
    'Wallet Transaction Payments': [
      { key: 'txnId', title: 'Transaction Id', width: 140 },
      { key: 'customer', title: 'Name (Added By)', width: 160, render: (r) => <Row gap={4}><Text>{r.customer}</Text><Ionicons name="chevron-forward" size={12} color={colors.textMuted} /></Row>, value: (r) => r.customer },
      { key: 'customerNumber', title: 'Mobile Number', width: 120 },
      { key: 'date', title: 'Date', width: 100 },
      { key: 'time', title: 'Time', width: 90 },
      { key: 'total', title: 'Amount', width: 90, render: inr('total') },
      { key: 'status', title: 'Status', width: 90, render: (r) => <StatusPill status={Number(r.txnId.slice(-1)) % 3 ? 'Credit' : 'Debit'} />, value: (r) => (Number(r.txnId.slice(-1)) % 3 ? 'Credit' : 'Debit') },
    ],
    'Cash Commission Payments': [
      { key: 'bookingId', title: 'DP Id', width: 90 },
      { key: 'driver', title: 'Driver Name', width: 140 },
      { key: 'customerNumber', title: 'Driver Number', width: 120 },
      { key: 'driverType', title: 'Type', width: 100, render: (r) => <Badge label={r.driverType} tone="brand" />, value: (r) => r.driverType },
      { key: 'txnId', title: 'Transaction Id', width: 140 },
      { key: 'date', title: 'Date', width: 100 },
      { key: 'time', title: 'Time', width: 90 },
      { key: 'commission', title: 'Amount', width: 90, render: inr('commission') },
    ],
  };
  const columns = cols[tab];
  const total = transactions.reduce((s, t) => s + t.total, 0);

  return (
    <Page>
      <PageHeader
        title="Payment Management"
        subtitle="Online, cash, wallet and cash-commission payments."
        actions={
          <Pressable onPress={() => setEdit(true)} style={styles.revenueOption}>
            <Text style={styles.revenueLabel}>Set Min Wallet Amount Limit: ₹{limit}</Text>
            <Ionicons name="pencil" size={15} color={colors.brand} />
          </Pressable>
        }
      />
      <Tabs tabs={TABS} value={tab} onChange={setTab} />
      <Row wrap gap={12}>
        <StatCard accent label={tab === 'Cash Booking' ? 'Total Cash Revenue' : 'Total Revenue'} value={`₹${total.toLocaleString('en-IN')}`} icon="trending-up" />
        <StatCard label="Admin Commission" value={`₹${(transactions.length * 50).toLocaleString('en-IN')}`} icon="pie-chart-outline" />
        <StatCard label="GST Collected" value={`₹${(transactions.length * 10).toLocaleString('en-IN')}`} icon="receipt-outline" />
      </Row>
      <FilterBar
        filters={tab === 'Wallet Transaction Payments' ? [] : [{ label: tab === 'Cash Commission Payments' ? 'Driver Type' : 'Book For', options: ['All', 'Driver', 'Chauffeur', 'Bike Taxi'] }]}
        right={<Button title="Export Report" icon="download-outline" variant="dark" size="sm" onPress={() => exportCsv(tab, columns, transactions)} />}
      />
      <DataTable columns={columns} data={transactions} />

      <AppModal visible={edit} onClose={() => setEdit(false)} title="Wallet Min Limit For Driver" width={400}>
        <Input label="Amount (₹)" value={limit} onChangeText={setLimit} keyboardType="numeric" />
        <View style={styles.revenueBlock} />
        <Button title="Save" full onPress={() => { setEdit(false); setMsg('Wallet limit updated!'); }} />
      </AppModal>
      <SuccessModal message={msg} onClose={() => setMsg(null)} />
    </Page>
  );
}
