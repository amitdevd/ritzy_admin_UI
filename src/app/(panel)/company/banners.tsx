import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { AppModal, Button, CellAction, ConfirmModal, DataTable, Input, Page, PageHeader, Row, SuccessModal, Tabs, Toggle, UploadBox } from '@/components/ui';
import { range } from '@/data/mock';
import { colors, gradients } from '@/theme';
import { styles } from '@/styles/panel/company/banners.styles';

const TABS = ['Driver Service Banner', 'Taxi Service Banner'] as const;

export default function Banners() {
  const [tab, setTab] = useState<(typeof TABS)[number]>('Driver Service Banner');
  const [form, setForm] = useState(false);
  const [del, setDel] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [on, setOn] = useState<Record<number, boolean>>({});
  const driver = tab === 'Driver Service Banner';

  return (
    <Page>
      <PageHeader title="Promotional Ads Banner" subtitle="Home page promotional banners in the user app." actions={<Button title="Add" icon="add" onPress={() => setForm(true)} />} />
      <Tabs tabs={TABS} value={tab} onChange={setTab} />
      <DataTable
        data={range(5).map((i) => ({ i, title: ['Monsoon Rides', 'Airport Special', 'Weekend Getaway', 'Corporate Plan', 'Refer & Earn'][i], url: `https://ritzy.app/promo/${i + 1}` }))}
        columns={[
          ...(driver ? [{ key: 'title', title: 'Title', width: 180 }] : []),
          { key: 'url', title: 'URL', width: 220 },
          {
            key: 'img',
            title: 'Advertisement Image',
            width: 200,
            render: (r) => (
              <LinearGradient colors={r.i % 2 ? gradients.ink : gradients.brand} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.bannersGradient}>
                <Ionicons name="image-outline" size={22} color="#fff" />
              </LinearGradient>
            ),
          },
          { key: 'block', title: 'Block / Unblock', width: 110, render: (r) => <Toggle value={on[r.i] ?? true} onChange={(v) => setOn((o) => ({ ...o, [r.i]: v }))} /> },
          { key: 'remove', title: 'Remove', width: 80, render: () => <CellAction icon="trash-outline" color={colors.danger} onPress={() => setDel(true)} /> },
          { key: 'edit', title: 'Edit', width: 70, render: () => <CellAction icon="create-outline" onPress={() => setForm(true)} /> },
        ]}
      />
      <AppModal visible={form} onClose={() => setForm(false)} title="Add Banner" width={560}>
        <View style={styles.bannersBlock}>
          {driver && (
            <Row gap={10}>
              <Input label="Title (English)" containerStyle={styles.bannersField} />
              <Input label="Title (Hindi)" containerStyle={styles.bannersField} />
            </Row>
          )}
          <Input label="URL Link" placeholder="https://" autoCapitalize="none" />
          <Text style={styles.bannersMuted}>Upload Ad Banner Image</Text>
          <UploadBox size={110} />
          <Button title="Save" onPress={() => { setForm(false); setMsg('Banner saved!'); }} style={styles.bannersButton} />
        </View>
      </AppModal>
      <ConfirmModal visible={del} danger message="Remove this banner?" confirmText="Remove" onClose={() => setDel(false)} onConfirm={() => { setDel(false); setMsg('Banner removed!'); }} />
      <SuccessModal message={msg} onClose={() => setMsg(null)} />
    </Page>
  );
}
