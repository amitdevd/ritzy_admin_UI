import React, { useState } from 'react';
import { Text, View } from 'react-native';
import {
  AppModal, Badge, Button, CellAction, ConfirmModal, DataTable, Input, KeyValue, MapCanvas, Note, Page, PageHeader, Row, SuccessModal, Toggle,
} from '@/components/ui';
import { range } from '@/data/mock';
import { colors } from '@/theme';
import { styles } from '@/styles/panel/company/operational-area.styles';

const STATES = ['Uttar Pradesh', 'Delhi', 'Haryana', 'Rajasthan', 'Maharashtra'];
const CITIES = ['Noida', 'Ghaziabad', 'Lucknow', 'Agra', 'Varanasi'];
const WEATHER = ['Clear · 24°C', 'Fog · 12°C', 'Rain · 19°C', 'Haze · 21°C', 'Clear · 26°C'];

export default function OperationalArea() {
  const [state, setState] = useState<string | null>(null);
  const [city, setCity] = useState<string | null>(null);
  const [on, setOn] = useState<Record<string, boolean>>({});
  const [all, setAll] = useState(true);
  const [map, setMap] = useState<'view' | 'add' | null>(null);
  const [weather, setWeather] = useState<string | null>(null);
  const [del, setDel] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const tog = (k: string) => <Toggle value={on[k] ?? all} onChange={(v) => setOn((o) => ({ ...o, [k]: v }))} />;

  const level = city ? 'regions' : state ? 'cities' : 'states';
  const crumbs = ['States', state, city].filter(Boolean) as string[];

  return (
    <Page>
      <PageHeader
        title={level === 'states' ? 'Operational Locations' : level === 'cities' ? 'Operational Cities' : 'Operational Regions'}
        subtitle="State → City → Region. Rides can only be booked inside enabled regions."
        onBack={level !== 'states' ? () => (city ? setCity(null) : setState(null)) : undefined}
        actions={
          <Row gap={10}>
            {level !== 'states' && <Toggle label="Enable / Disable All" value={all} onChange={setAll} />}
            {level === 'regions' && <Button title="Add Region" icon="add" onPress={() => setMap('add')} />}
          </Row>
        }
      />
      <Row gap={6}>
        {crumbs.map((c, i) => (
          <Row key={c} gap={6}>
            {i > 0 && <Text style={styles.operationalAreaMuted}>›</Text>}
            <Badge label={c} tone={i === crumbs.length - 1 ? 'brand' : 'neutral'} />
          </Row>
        ))}
      </Row>
      <Input icon="search" placeholder={`Search ${level}`} />

      {level === 'states' && (
        <DataTable
          data={STATES.map((s) => ({ s }))}
          columns={[
            { key: 's', title: 'States', width: 240 },
            { key: 'c', title: 'City', width: 120, render: (r) => <CellAction icon="eye-outline" label="View" onPress={() => setState(r.s)} /> },
            { key: 'a', title: 'Action', width: 100, render: (r) => tog(r.s) },
          ]}
        />
      )}
      {level === 'cities' && (
        <DataTable
          data={CITIES.map((c, i) => ({ c, w: WEATHER[i] }))}
          columns={[
            { key: 'c', title: 'City', width: 200 },
            { key: 'w', title: 'View Weather Condition', width: 160, render: (r) => <CellAction icon="partly-sunny-outline" label="Weather" onPress={() => setWeather(`${r.c}: ${r.w}`)} /> },
            { key: 'r', title: 'Regions', width: 120, render: (r) => <CellAction icon="eye-outline" label="View" onPress={() => setCity(r.c)} /> },
            { key: 'a', title: 'Action', width: 100, render: (r) => tog(`${state}:${r.c}`) },
          ]}
        />
      )}
      {level === 'regions' && (
        <DataTable
          data={range(6).map((i) => ({ id: `${125487 + i}`, name: `Sector ${62 + i}`, radius: `${2 + (i % 3) * 4} KM` }))}
          columns={[
            { key: 'id', title: 'Region Id', width: 120 },
            { key: 'name', title: 'Region Name', width: 200 },
            { key: 'radius', title: 'Radius', width: 100 },
            {
              key: 'a',
              title: 'Action',
              width: 220,
              render: (r) => (
                <Row gap={4}>
                  {tog(`${city}:${r.id}`)}
                  <CellAction icon="trash-outline" color={colors.danger} onPress={() => setDel(true)} />
                  <Button title="View Map" size="sm" variant="secondary" onPress={() => setMap('view')} />
                </Row>
              ),
            },
          ]}
        />
      )}

      <AppModal visible={!!map} onClose={() => setMap(null)} title={map === 'add' ? 'Add Region' : 'Noida Sec 62 · 2 KM Region Area'} width={860}>
        {map === 'add' && (
          <Row gap={10} style={styles.operationalAreaRow} wrap>
            <Input icon="search" placeholder="Search region by entering region name (Google search)" containerStyle={styles.operationalAreaField} />
            <Input placeholder="Radius (KM)" keyboardType="numeric" containerStyle={styles.operationalAreaField2} />
          </Row>
        )}
        <MapCanvas height={360} pins={[{ x: 50, y: 45, kind: 'pickup', label: 'Noida Sec 62 · 2 KM' }]} />
        {map === 'add' && (
          <>
            <Note>After you search, the region area is selected automatically.</Note>
            <Button title="Add" onPress={() => { setMap(null); setMsg('Region Added Successfully!'); }} style={styles.operationalAreaButton} />
          </>
        )}
      </AppModal>
      <AppModal visible={!!weather} onClose={() => setWeather(null)} title="Weather Condition" width={380}>
        <KeyValue rows={[['City · Now', weather ?? ''], ['Weather surge', 'Applied from Fare › Surge › Weather']]} />
      </AppModal>
      <ConfirmModal visible={del} danger message="Delete this region?" confirmText="Delete" onClose={() => setDel(false)} onConfirm={() => { setDel(false); setMsg('Region deleted!'); }} />
      <SuccessModal message={msg} onClose={() => setMsg(null)} />
      <View />
    </Page>
  );
}
