import React, { useState } from 'react';
import { ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Avatar, Button, Card, FilterBar, Input, MapCanvas, MapPin, Page, PageHeader, Row, StatCard, StatusPill, Toggle } from '@/components/ui';
import { name, phone, range } from '@/data/mock';
import { colors } from '@/theme';
import { styles } from '@/styles/panel/rides/heat-map.styles';

const PINS: MapPin[] = [
  ...range(9).map((i) => ({ x: 10 + ((i * 37) % 80), y: 12 + ((i * 23) % 70), kind: 'online' as const })),
  ...range(5).map((i) => ({ x: 15 + ((i * 41) % 70), y: 20 + ((i * 31) % 60), kind: 'onride' as const })),
  ...range(4).map((i) => ({ x: 8 + ((i * 53) % 80), y: 30 + ((i * 17) % 55), kind: 'offline' as const })),
  { x: 46, y: 46, kind: 'demand', label: 'Garden Galleria (200)' },
  { x: 76, y: 52, kind: 'demand', label: 'Gaur City (200)' },
  { x: 32, y: 78, kind: 'demand', label: 'DLF Mall (200)' },
];

export default function HeatMap() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const [live, setLive] = useState(true);
  const list = range(8).map((i) => ({ kind: i % 3 === 1 ? 'Customer' : 'Driver', name: name(i + 3), id: `DP-${1245 + i}`, mobile: phone(i + 3), status: ['Online', 'On Ride', 'Offline'][i % 3] }));

  return (
    <Page>
      <PageHeader
        title="Heat Map"
        subtitle="Drivers, customers and high-demand areas. Tap a person on the list to highlight them on the map."
        actions={<Button title="Send Notification" icon="megaphone-outline" onPress={() => router.push('/alerts/notifications')} />}
      />
      <FilterBar
        dates={false}
        filters={[
          { label: 'City', options: ['All', 'City 1', 'City 2', 'City 3'] },
          { label: 'Driver', options: ['All', 'Driver', 'Chauffeur', 'Bike Rider'] },
          { label: "Driver's Status", options: ['All', 'Online', 'Offline', 'On-Ride'] },
          { label: 'User Status', options: ['All', 'Online', 'On-Ride'] },
        ]}
      />
      <Row wrap gap={12}>
        <StatCard label="Total Drivers" value={100} icon="car-sport-outline" hint="Online 100 · Offline 100 · On-ride 100" />
        <StatCard label="Total Customers" value={100} icon="people-outline" hint="Online 100 · On-ride 100" />
        <StatCard accent label="Total Rides Booked (Today)" value={300} icon="flame-outline" hint="High demand: 3 areas" />
      </Row>
      <View style={[styles.heatMapBlock, { flexDirection: width >= 1100 ? 'row' : 'column' }]}>
        <Card style={[styles.heatMapCard, { width: width >= 1100 ? 360 : undefined }]} padded>
          <Input icon="search" placeholder="Search DP Id / Name" />
          <ScrollView style={styles.heatMapScroll} contentContainerStyle={styles.heatMapCard}>
            {list.map((p) => (
              <View key={p.id} style={styles.heatMapBox}>
                <Row gap={10}>
                  <Avatar name={p.name} size={34} />
                  <View style={styles.heatMapFill}>
                    <Text style={styles.heatMapLabel}>{p.name}</Text>
                    <Text style={styles.heatMapMuted}>
                      {p.kind} · {p.kind === 'Driver' ? `${p.id} · ` : ''}{p.mobile}
                    </Text>
                  </View>
                  <StatusPill status={p.status} />
                </Row>
                <Row gap={6}>
                  <Button title="Track" size="sm" icon="navigate-outline" />
                  {p.kind === 'Driver' && <Button title="View" size="sm" variant="secondary" />}
                  {p.status === 'On Ride' && <Button title="Reassign" size="sm" variant="dark" />}
                  <Button title="Notify" size="sm" variant="outline" />
                </Row>
              </View>
            ))}
          </ScrollView>
        </Card>
        <View style={styles.heatMapFill2}>
          <Row style={styles.heatMapRow} wrap>
            <Row gap={16} wrap>
              {[['#22C55E', 'Online drivers'], ['#9CA3AF', 'Offline drivers'], [colors.brand, 'On-ride drivers'], ['#F59E0B', 'High demand area']].map(([c, l]) => (
                <Row key={l} gap={6}>
                  <Ionicons name="ellipse" size={10} color={c} />
                  <Text style={styles.heatMapMuted}>{l}</Text>
                </Row>
              ))}
            </Row>
            <Toggle label="Live Tracking" value={live} onChange={setLive} />
          </Row>
          <MapCanvas pins={PINS} height={560} />
        </View>
      </View>
    </Page>
  );
}
