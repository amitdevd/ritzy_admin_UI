import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  AppModal, Button, Card, CellAction, Column, ConfirmModal, DataTable, DateField, FilterBar, Grid, Input, Page, PageHeader, Row,
  Select, StatusPill, SuccessModal, Toggle, exportCsv,
} from '@/components/ui';
import { customers, date, range } from '@/data/mock';
import { colors } from '@/theme';
import { styles } from '@/styles/panel/rides/coupons.styles';

const SERVICES = ['All', 'One Way', 'Round', 'Outstation', 'Routine', 'Bike Taxi'];
const coupons = range(12).map((i) => ({
  id: `C${i}`,
  service: SERVICES[(i % 5) + 1],
  title: ['Weekend Ride', 'First Ride', 'Festive Offer', 'Late Night', 'Airport Run'][i % 5],
  code: `KBK${555 + i}`,
  discountType: i % 2 ? 'Flat ₹100' : 'Percentage (5%)',
  upto: 50 + (i % 3) * 25,
  start: `${date(i)}, 2:00 PM`,
  end: `${date(i + 10)}, 2:00 PM`,
  description: 'Valid on app bookings only.',
  usageLimit: 1 + (i % 3),
  couponFor: ['New User', 'Casual User', 'All'][i % 3],
  minBooking: 500,
  used: 25 + i,
  status: i % 4 === 3 ? 'Expired' : 'Active',
  on: i % 4 !== 3,
}));
type C = (typeof coupons)[number];

function DiscountSetting({ label, value }: { label: string; value: string }) {
  const [edit, setEdit] = useState(false);
  return (
    <Row gap={8}>
      <Text style={styles.discountSettingLabel}>{label}</Text>
      <Input defaultValue={value} editable={edit} containerStyle={styles.discountSettingField} />
      <Pressable onPress={() => setEdit(!edit)}>
        <Ionicons name={edit ? 'checkmark-circle' : 'pencil'} size={18} color={colors.brand} />
      </Pressable>
    </Row>
  );
}

export default function Coupons() {
  const [form, setForm] = useState<'add' | 'edit' | null>(null);
  const [history, setHistory] = useState(false);
  const [del, setDel] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [on, setOn] = useState<Record<string, boolean>>({});
  const [type, setType] = useState('One Way');
  const [disc, setDisc] = useState('Percentage (%)');
  const [forWho, setForWho] = useState('All');

  const columns: Column<C>[] = [
    { key: 'service', title: 'Service Type', width: 110 },
    { key: 'title', title: 'Title Name', width: 130 },
    { key: 'code', title: 'Coupon Code', width: 110, render: (r) => <View style={styles.couponsBox}><Text style={styles.couponsTitle}>{r.code}</Text></View>, value: (r) => r.code },
    { key: 'discountType', title: 'Discount Type', width: 130 },
    { key: 'upto', title: 'Discount Upto', width: 100, render: (r) => <Text>₹{r.upto}</Text>, value: (r) => r.upto },
    { key: 'start', title: 'Start Date & Time', width: 160 },
    { key: 'end', title: 'End Date & Time', width: 160 },
    { key: 'description', title: 'Description', width: 180 },
    { key: 'usageLimit', title: 'Usage Limit', width: 80 },
    { key: 'couponFor', title: 'Coupon For', width: 100 },
    { key: 'minBooking', title: 'Min Booking Amount', width: 110, render: (r) => <Text>₹{r.minBooking}</Text>, value: (r) => r.minBooking },
    { key: 'used', title: 'Usage History', width: 110, render: (r) => <Row gap={4}><Text style={styles.couponsLabel}>{r.used}</Text><CellAction icon="eye-outline" onPress={() => setHistory(true)} /></Row>, value: (r) => r.used },
    { key: 'status', title: 'Status', width: 90, render: (r) => <StatusPill status={r.status} /> },
    {
      key: 'actions',
      title: 'Action',
      width: 140,
      render: (r) => (
        <Row gap={2}>
          <CellAction icon="create-outline" onPress={() => setForm('edit')} />
          <CellAction icon="trash-outline" color={colors.danger} onPress={() => setDel(true)} />
          <Toggle value={on[r.id] ?? r.on} onChange={(v) => setOn((o) => ({ ...o, [r.id]: v }))} />
        </Row>
      ),
    },
  ];

  return (
    <Page>
      <PageHeader title="Coupon & Promo Code Management" subtitle="Create service-specific promo codes, set default ride discounts and track redemptions." actions={<Button title="Create" icon="add" onPress={() => setForm('add')} />} />
      <Card>
        <Row wrap gap={24}>
          <DiscountSetting label="Instant Ride Discount" value="Flat 100 Off" />
          <DiscountSetting label="Self Pickup Discount" value="Flat 100 Off" />
        </Row>
      </Card>
      <FilterBar
        dates={false}
        filters={[{ label: 'Service Type', options: SERVICES }, { label: 'Status', options: ['All', 'Active', 'Expired'] }]}
        right={<Button title="Export" icon="download-outline" variant="dark" size="sm" onPress={() => exportCsv('coupons', columns, coupons)} />}
      />
      <DataTable columns={columns} data={coupons} />

      <AppModal visible={!!form} onClose={() => setForm(null)} title={form === 'edit' ? 'Edit Promo Code' : 'Add Promo Code'} width={780}>
        <Grid min={300} gap={14}>
          <Select label="Select Type" value={type} options={SERVICES.slice(1)} onChange={setType} />
          <Select label="Select Discount" value={disc} options={['Percentage (%)', 'Flat']} onChange={setDisc} />
          <Row gap={8}>
            <Input label="Title (English)" containerStyle={styles.couponsField} />
            <Input label="Title (Hindi)" containerStyle={styles.couponsField} />
          </Row>
          <Input label="Maximum Discount Upto" placeholder="₹" keyboardType="numeric" />
          <Input label="Coupon Code" autoCapitalize="characters" />
          <Input label="Minimum Booking Amount for Promo" placeholder="₹" keyboardType="numeric" />
          <Input label={disc === 'Flat' ? 'Flat Amount' : 'Discount Percentage'} placeholder={disc === 'Flat' ? '₹' : '%'} keyboardType="numeric" />
          <Input label="Usage Limit per User" keyboardType="numeric" />
          <Row gap={8}>
            <DateField label="Starting Date" />
            <DateField label="Time" time />
          </Row>
          <Row gap={8}>
            <DateField label="End Date" />
            <DateField label="Time" time />
          </Row>
          <Select label="Coupon For" value={forWho} options={['All', 'New Customer', 'Casual Customer']} onChange={setForWho} />
        </Grid>
        <Row gap={8} style={styles.couponsRow}>
          <Input label="Description (English)" multiline containerStyle={styles.couponsField} />
          <Input label="Description (Hindi)" multiline containerStyle={styles.couponsField} />
        </Row>
        <Button title={form === 'edit' ? 'Update' : 'Add Promo Code'} onPress={() => { setForm(null); setMsg(form === 'edit' ? 'Promo code updated!' : 'Promo code added!'); }} style={styles.couponsButton} />
      </AppModal>

      <AppModal visible={history} onClose={() => setHistory(false)} title="Usage History" width={760}>
        <DataTable
          pageSize={6}
          data={customers.slice(0, 10).map((c, i) => ({ ride: `KBK${555 + i}`, name: `${c.firstName} ${c.lastName}`, mobile: c.mobile, at: `${c.regDate}, 2:00 PM`, discount: '₹50' }))}
          columns={[
            { key: 'ride', title: 'Ride Id', width: 100 },
            { key: 'name', title: 'Customer Name', width: 160 },
            { key: 'mobile', title: 'Mobile Number', width: 130 },
            { key: 'at', title: 'Date & Time', width: 170 },
            { key: 'discount', title: 'Discount Amount', width: 110 },
          ]}
        />
      </AppModal>
      <ConfirmModal visible={del} danger message="Remove this promo code?" confirmText="Remove" onClose={() => setDel(false)} onConfirm={() => { setDel(false); setMsg('Promo code removed!'); }} />
      <SuccessModal message={msg} onClose={() => setMsg(null)} />
    </Page>
  );
}

