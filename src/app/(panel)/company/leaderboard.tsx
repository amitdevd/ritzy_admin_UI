import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Badge, Button, Card, Column, DataTable, FilterBar, Input, Note, Page, PageHeader, Row, Stars, SuccessModal, Tabs, exportCsv } from '@/components/ui';
import { name, phone, range, date } from '@/data/mock';
import { colors, gradients } from '@/theme';
import { styles } from '@/styles/panel/company/leaderboard.styles';

const TABS = ['Maximum Earnings', 'Maximum Rides', 'Maximum Ratings'] as const;
type Tab = (typeof TABS)[number];
const rows = range(10).map((i) => ({ rank: i + 1, date: date(i), type: ['Driver', 'Chauffeur', 'Bike Rider'][i % 3], driverId: `${12455 + i}`, name: name(i + 7), mobile: phone(i + 7), earnings: 6000 - i * 200, rides: 60 - i * 2, rating: 5 - (i % 3) * 0.5, reward: [1000, 500, 300][i] ?? 0 }));
type R = (typeof rows)[number];

function Podium({ tab }: { tab: Tab }) {
  return (
    <Row gap={14} wrap style={styles.podiumRow}>
      {[1, 0, 2].map((idx) => {
        const r = rows[idx];
        const h = idx === 0 ? 150 : idx === 1 ? 120 : 100;
        return (
          <LinearGradient key={idx} colors={idx === 0 ? gradients.brand : gradients.ink} style={[styles.podiumGradient, { height: h }]}>
            <Text style={styles.podiumTitle}>RANK {r.rank}</Text>
            <Text style={styles.podiumTitle2}>{r.name}</Text>
            <Text style={styles.podiumText}>{tab === 'Maximum Earnings' ? `₹${r.earnings}` : tab === 'Maximum Rides' ? `${r.rides} rides` : `${r.rating} ★`}</Text>
          </LinearGradient>
        );
      })}
    </Row>
  );
}

export default function Leaderboard() {
  const [tab, setTab] = useState<Tab>('Maximum Earnings');
  const [settings, setSettings] = useState(false);
  const [edit, setEdit] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const metric: Column<R> =
    tab === 'Maximum Earnings'
      ? { key: 'earnings', title: 'Max Earnings', width: 110, render: (r) => <Text>₹{r.earnings}</Text>, value: (r) => r.earnings }
      : tab === 'Maximum Rides'
        ? { key: 'rides', title: 'Max Rides Completed', width: 140 }
        : { key: 'rating', title: 'Max Ratings', width: 120, render: (r) => <Stars value={r.rating} size={12} />, value: (r) => r.rating };
  const columns: Column<R>[] = [
    { key: 'rank', title: 'Rank', width: 70, render: (r) => <Badge label={`Rank ${r.rank}`} tone={r.rank <= 3 ? 'brand' : 'neutral'} />, value: (r) => r.rank },
    { key: 'date', title: 'Date', width: 100 },
    { key: 'type', title: 'Type', width: 100 },
    { key: 'driverId', title: 'Driver Id', width: 90 },
    { key: 'name', title: 'Name', width: 140 },
    { key: 'mobile', title: 'Mobile Number', width: 120 },
    metric,
    { key: 'reward', title: 'Reward Amount', width: 110, render: (r) => <Text style={[styles.leaderboardLabel, { color: r.reward ? colors.brand : colors.textSubtle }]}>{r.reward ? `₹${r.reward}` : '—'}</Text>, value: (r) => r.reward },
  ];

  return (
    <Page>
      <PageHeader
        title={settings ? 'Leaderboard Settings' : 'Leaderboard Management'}
        subtitle="Weekly top 10 leaderboard. Refreshes every Tuesday."
        onBack={settings ? () => setSettings(false) : undefined}
        actions={!settings ? <Button title="Settings" icon="settings-outline" onPress={() => setSettings(true)} /> : <Button title={edit ? 'Save' : 'Edit'} icon={edit ? 'checkmark' : 'pencil'} onPress={() => { if (edit) setMsg('Leaderboard rewards updated!'); setEdit(!edit); }} />}
      />
      <Tabs tabs={TABS} value={tab} onChange={setTab} />
      {settings ? (
        <Card style={styles.leaderboardCard}>
          {[['Rank 1 Reward Amount', '1000'], ['Rank 2 Reward Amount', '500'], ['Rank 3 Reward Amount', '300']].map(([k, v]) => (
            <Row key={k} gap={16}>
              <Text style={styles.leaderboardLabel2}>{k}</Text>
              <Input defaultValue={v} editable={edit} keyboardType="numeric" containerStyle={styles.leaderboardField} right={<Text style={styles.leaderboardMuted}>₹</Text>} />
            </Row>
          ))}
        </Card>
      ) : (
        <>
          <Podium tab={tab} />
          <Note>Weekly top 10 leaderboard only.</Note>
          <FilterBar search={false} filters={[{ label: 'Type', options: ['All', 'Driver', 'Chauffeur', 'Bike Rider'] }]} right={<Button title="Export" icon="download-outline" variant="dark" size="sm" onPress={() => exportCsv(`leaderboard-${tab}`, columns, rows)} />} />
          <DataTable serial columns={columns} data={rows} pageSize={10} />
        </>
      )}
      <View />
      <SuccessModal message={msg} onClose={() => setMsg(null)} />
    </Page>
  );
}
