import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  AppModal, Avatar, Button, CellAction, Column, DataTable, FilterBar, Grid, Input, KeyValue, Page, PageHeader, Row, Select,
  Stars, StatusPill, SuccessModal, Tabs, Toggle, exportCsv,
} from '@/components/ui';
import { customers, name, phone, range } from '@/data/mock';
import { colors } from '@/theme';
import { styles } from '@/styles/panel/users/customers.styles';

type Customer = (typeof customers)[number];
type M = 'cars' | 'points' | 'locations' | 'contacts' | 'stats' | 'add' | null;
const TABS = ['App Registered User', 'Admin Added Users'] as const;

export default function Customers() {
  const [tab, setTab] = useState<(typeof TABS)[number]>('App Registered User');
  const [modal, setModal] = useState<M>(null);
  const [row, setRow] = useState<Customer | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [enabled, setEnabled] = useState<Record<string, boolean>>({});
  const [salutation, setSalutation] = useState('Mr');
  const admin = tab === 'Admin Added Users';

  const open = (m: M, r: Customer) => () => {
    setRow(r);
    setModal(m);
  };
  const countEye = (m: M, k: keyof Customer) => (r: Customer) => (
    <Row gap={4}>
      <Text style={styles.countEyeLabel}>{String(r[k])}</Text>
      <CellAction icon="eye-outline" onPress={open(m, r)} />
    </Row>
  );

  const columns: Column<Customer>[] = [
    { key: 'salutation', title: 'Mr/Miss', width: 70 },
    { key: 'firstName', title: 'First Name', width: 110, sortable: true },
    { key: 'lastName', title: 'Last Name', width: 110 },
    { key: 'img', title: 'Profile Image', width: 80, render: (r) => <Avatar name={`${r.firstName} ${r.lastName}`} size={30} /> },
    { key: 'regDate', title: 'Registration Date', width: 120, sortable: true },
    { key: 'mobile', title: 'Mobile Number', width: 120 },
    { key: 'email', title: 'Email Id', width: 180 },
    { key: 'age', title: 'Age', width: 60, sortable: true },
    { key: 'city', title: 'City', width: 90 },
    { key: 'lastLogin', title: 'Last Login', width: 150 },
    { key: 'wallet', title: 'Wallet Balance', width: 100, sortable: true, render: (r) => <Text>₹{r.wallet}</Text>, value: (r) => r.wallet },
    { key: 'cars', title: 'Added Cars', width: 90, render: countEye('cars', 'cars') },
    { key: 'ritzyPoints', title: 'Ritzy Points', width: 100, render: countEye('points', 'ritzyPoints') },
    { key: 'savedLocations', title: 'Saved Locations', width: 100, render: countEye('locations', 'savedLocations') },
    { key: 'trustedContacts', title: 'Trusted Contacts', width: 100, render: countEye('contacts', 'trustedContacts') },
    { key: 'stats', title: 'View Stats', width: 80, align: 'center', render: (r) => <CellAction icon="stats-chart-outline" onPress={open('stats', r)} /> },
    ...(admin ? [{ key: 'addedBy', title: 'Added By', width: 90 } as Column<Customer>] : []),
    { key: 'status', title: 'Account Status', width: 110, render: (r) => <StatusPill status={r.status} /> },
    {
      key: 'actions',
      title: 'Action',
      width: admin ? 110 : 80,
      render: (r) => (
        <Row gap={4}>
          <Toggle value={enabled[r.id] ?? r.enabled} onChange={(v) => setEnabled((e) => ({ ...e, [r.id]: v }))} />
          {admin && <CellAction icon="create-outline" onPress={() => setModal('add')} />}
        </Row>
      ),
    },
  ];
  const data = admin ? customers.slice(10) : customers;

  return (
    <Page>
      <PageHeader
        title="User Management"
        subtitle="Customers registered on the app and customers added by admins."
        actions={admin ? <Button title="Add User" icon="person-add-outline" onPress={() => setModal('add')} /> : undefined}
      />
      <Tabs tabs={TABS} value={tab} onChange={setTab} />
      <FilterBar
        filters={[
          { label: 'Account Status', options: ['All', 'Active', 'Logged out', 'Deleted'] },
          { label: 'Gender', options: ['All', 'Mr', 'Ms'] },
          { label: 'Age', options: ['All', 'Below 18', '18 to 60', '60 Above'] },
          { label: 'City', options: ['All', 'City 1', 'City 2', 'City 3'] },
          ...(admin ? [{ label: 'Added By', options: ['All', 'Admin', 'Sub Admin'] }] : [{ label: 'Wallet', options: ['0 to 500', '500 Above'] }]),
        ]}
        right={<Button title="Generate Report" icon="download-outline" variant="dark" size="sm" onPress={() => exportCsv('customers', columns, data)} />}
      />
      <DataTable columns={columns} data={data} />

      <AppModal visible={modal === 'add'} onClose={() => setModal(null)} title="Create Customer Account">
        <View style={styles.customersBlock}>
          <Select label="Select Salutation" value={salutation} options={['Mr', 'Miss', 'Mrs']} onChange={setSalutation} />
          <Grid min={200} gap={12}>
            <Input label="First Name*" placeholder="First name" />
            <Input label="Last Name" placeholder="Last name" />
            <Input label="Mobile Number*" placeholder="Mobile number" keyboardType="phone-pad" />
            <Input label="Email Id" placeholder="Email id" />
          </Grid>
          <Input label="Password" secure placeholder="Set a password" />
          <Button title="Create Account" onPress={() => { setModal(null); setMsg('Customer Account Created Successfully!'); }} style={styles.customersButton} />
        </View>
      </AppModal>

      <AppModal visible={modal === 'cars'} onClose={() => setModal(null)} title="Car Details" width={480}>
        {range(row?.cars ?? 1).map((i) => (
          <Row key={i} gap={14} style={styles.customersBox}>
            <View style={styles.customersBox2}>
              <Ionicons name="car-sport" size={22} color={colors.brand} />
            </View>
            <View style={styles.customersFill}>
              <Text style={styles.countEyeLabel}>DL 3C AB {4521 + i}</Text>
              <Text style={styles.customersMuted}>Hyundai Creta · 202{i + 1}</Text>
            </View>
            <StatusPill status="Active" />
            <Text style={styles.customersLabel}>SUV (Manual)</Text>
          </Row>
        ))}
      </AppModal>

      <AppModal visible={modal === 'points'} onClose={() => setModal(null)} title="Ritzy Points Stats" width={420}>
        {[['Earned', 2000, 'trending-up'], ['Redeemed', 1000, 'gift-outline'], ['Available', 1000, 'wallet-outline']].map(([k, v, ic]) => (
          <Row key={k as string} gap={14} style={styles.customersRow}>
            <Ionicons name={ic as any} size={22} color={colors.brand} />
            <Text style={styles.customersText}>{k}</Text>
            <Text style={styles.customersTitle}>{v}</Text>
          </Row>
        ))}
      </AppModal>

      <AppModal visible={modal === 'locations'} onClose={() => setModal(null)} title="Saved Locations" width={640}>
        <DataTable
          pageSize={6}
          data={range(row?.savedLocations ?? 3).map((i) => ({ name: ['Home', 'Office', 'Gym', 'Parents', 'Club'][i % 5], address: `Tower ${i + 1}, Sector ${62 + i}, Noida, UP` }))}
          columns={[{ key: 'name', title: 'Saved Name', width: 140 }, { key: 'address', title: 'Address', width: 340 }]}
        />
      </AppModal>

      <AppModal visible={modal === 'contacts'} onClose={() => setModal(null)} title="Trusted Contacts" width={520}>
        <DataTable
          pageSize={6}
          data={range(Math.max(1, row?.trustedContacts ?? 1)).map((i) => ({ name: name(i + 30), contact: phone(i + 30) }))}
          columns={[{ key: 'name', title: 'Name', width: 200 }, { key: 'contact', title: 'Contact Number', width: 180 }]}
        />
      </AppModal>

      <AppModal visible={modal === 'stats'} onClose={() => setModal(null)} title="View Stats" width={460}>
        <KeyValue
          rows={[
            ['Total Coupons Redeemed', '10'],
            ['Total Insurance Opted', '10'],
            ['Total Active Hours', '50 Hours'],
            ['Total Donated', '₹1,000'],
            ['Booked for Someone Else', '5'],
            ['Total Ratings', <Stars key="s" value={5} />],
            ['Last Login', row?.lastLogin ?? ''],
            ['Total Bookings', '50'],
          ]}
        />
      </AppModal>

      <SuccessModal message={msg} onClose={() => setMsg(null)} />
    </Page>
  );
}
