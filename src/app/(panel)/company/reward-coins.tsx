import React, { useState } from 'react';
import { Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import {
  AppModal, Button, Card, CellAction, ConfirmModal, DataTable, Grid, Input, Page, PageHeader, Row, SectionTitle, StatusPill, SuccessModal,
  Tabs, Toggle, UploadBox,
} from '@/components/ui';
import { range } from '@/data/mock';
import { colors } from '@/theme';
import { rewardCoins as styles } from '@/styles/company';

const TABS = ['Customer', 'Driver'] as const;

function Field({ label, value, hint }: { label: string; value: string; hint?: string }) {
  const [edit, setEdit] = useState(false);
  return (
    <View style={styles.fieldBlock}>
      <Row gap={10}>
        <Text style={styles.fieldText}>{label}</Text>
        <Input defaultValue={value} editable={edit} containerStyle={styles.field} />
        <CellAction icon={edit ? 'checkmark-circle' : 'pencil'} onPress={() => setEdit(!edit)} />
      </Row>
      {!!hint && <Text style={styles.fieldMuted}>{hint}</Text>}
    </View>
  );
}

export default function RewardCoins() {
  const [tab, setTab] = useState<(typeof TABS)[number]>('Customer');
  const [enabled, setEnabled] = useState(true);
  const [brands, setBrands] = useState(false);
  const [add, setAdd] = useState(false);
  const [del, setDel] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [on, setOn] = useState<Record<number, boolean>>({});
  const customer = tab === 'Customer';

  if (brands) {
    return (
      <Page>
        <PageHeader title="Brand Coupons" subtitle="Partner coupons customers can buy with reward coins." onBack={() => setBrands(false)} actions={<Button title="Add Brand Coupon" icon="add" onPress={() => setAdd(true)} />} />
        <DataTable
          data={range(6).map((i) => ({ i, brand: ['Zomato', 'Myntra', 'BookMyShow', 'Swiggy', 'Nykaa', 'Ajio'][i], coins: 200, code: `DSDFV${i}`, offer: '10%', redeemed: 500 - i * 40 }))}
          columns={[
            { key: 'brand', title: 'Brand Name', width: 140 },
            { key: 'icon', title: 'Icon', width: 70, render: () => <Ionicons name="image-outline" size={20} color={colors.brand} /> },
            { key: 'coins', title: 'Coins Needed to Redeem', width: 150 },
            { key: 'code', title: 'Discount Code', width: 120 },
            { key: 'offer', title: 'Offer Discount', width: 110 },
            { key: 'redeemed', title: 'Total Redeem Count', width: 130 },
            { key: 'status', title: 'Status', width: 90, render: (r) => <StatusPill status={on[r.i] === false ? 'Inactive' : 'Active'} /> },
            { key: 'a', title: 'Action', width: 110, render: (r) => <Row gap={4}><CellAction icon="trash-outline" color={colors.danger} onPress={() => setDel(true)} /><Toggle value={on[r.i] ?? true} onChange={(v) => setOn((o) => ({ ...o, [r.i]: v }))} /></Row> },
          ]}
        />
        <AppModal visible={add} onClose={() => setAdd(false)} title="Add Brand Coupon" width={480}>
          <View style={styles.rewardCoinsBlock}>
            <Input label="Brand Name" />
            <Input label="Coins Needed to Redeem" keyboardType="numeric" />
            <Input label="Offer Discount" />
            <Input label="Coupon Code" autoCapitalize="characters" />
            <UploadBox label="Upload Brand Icon" />
            <Button title="Add" full onPress={() => { setAdd(false); setMsg('Brand coupon added!'); }} />
          </View>
        </AppModal>
        <ConfirmModal visible={del} danger message="Delete this brand coupon?" confirmText="Delete" onClose={() => setDel(false)} onConfirm={() => { setDel(false); setMsg('Brand coupon removed!'); }} />
        <SuccessModal message={msg} onClose={() => setMsg(null)} />
      </Page>
    );
  }

  return (
    <Page>
      <PageHeader title="Refer & Earn Management" subtitle="Reward coin value, earning and redeem rules, and brand coupons." />
      <Tabs tabs={TABS} value={tab} onChange={setTab} />
      <Card style={styles.rewardCoinsCard}>
        <Row wrap style={styles.rewardCoinsRow}>
          <View>
            <Text style={styles.rewardCoinsTitle}>Manage Referral Program</Text>
            <Text style={styles.rewardCoinsMuted}>Enable and manage a referral program for your {customer ? 'customers' : 'drivers'}</Text>
          </View>
          <Row gap={12}>
            <Toggle label={enabled ? 'Program Enabled' : 'Program Disabled'} value={enabled} onChange={setEnabled} />
            {customer && <Button title="Manage Brand Coupons" icon="pricetags-outline" variant="success" onPress={() => setBrands(true)} />}
          </Row>
        </Row>
        <Grid min={340} gap={24}>
          <View style={styles.rewardCoinsBlock2}>
            <SectionTitle title="Earning Criteria" subtitle={customer ? 'How many coins customers earn on each booking' : undefined} />
            {customer && <Field label="Every Ride Earning" value="5 %" />}
            <Text style={styles.rewardCoinsLabel}>Refer & Earn Earnings</Text>
            <Field label="Sender Gets" value={customer ? '100' : '₹500'} />
            <Field
              label="Receiver Gets"
              value={customer ? '100' : '₹500'}
              hint={customer ? 'After the first ride, 100 coins are auto-credited to both users.' : 'Each referred driver must complete 10 rides in a week.'}
            />
          </View>
          {customer && (
            <View style={styles.rewardCoinsBlock2}>
              <SectionTitle title="Set Coin Value" />
              <Field label="1 Coin Value" value="₹10" />
              <SectionTitle title="Redeem Criteria" />
              <Field label="Minimum coins required to redeem to wallet" value="500" />
            </View>
          )}
        </Grid>
      </Card>
      <SuccessModal message={msg} onClose={() => setMsg(null)} />
    </Page>
  );
}
