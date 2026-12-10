import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Button, Card, Grid, Page, PageHeader, Row, SuccessModal, Tabs } from '@/components/ui';
import { colors, gradients } from '@/theme';
import { styles } from '@/styles/panel/company/home-settings.styles';

const TABS = ['Driver Home Page Images', 'Bike Taxi Home Page Images', 'App Icon'] as const;
const ICONS = ['Default', 'Diwali', 'Christmas', 'Holi', 'Rakhi', 'EID', 'New Year'];

export default function HomeSettings() {
  const [tab, setTab] = useState<(typeof TABS)[number]>('Driver Home Page Images');
  const [icon, setIcon] = useState('Default');
  const [msg, setMsg] = useState<string | null>(null);

  return (
    <Page>
      <PageHeader title="User App Home Images" subtitle="Home page images and seasonal app icons for the user app." />
      <Tabs tabs={TABS} value={tab} onChange={setTab} />
      {tab !== 'App Icon' ? (
        <Grid min={260}>
          {[0, 1, 2].map((i) => (
            <Card key={i} style={styles.homeSettingsCard}>
              <LinearGradient colors={i === 1 ? gradients.ink : gradients.hero} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.homeSettingsGradient}>
                <Ionicons name={tab.startsWith('Bike') ? 'bicycle' : 'car-sport'} size={46} color="rgba(255,255,255,0.85)" />
                <Text style={styles.homeSettingsLabel}>Slide {i + 1}</Text>
              </LinearGradient>
              <Button title="Change Image" icon="cloud-upload-outline" variant="outline" size="sm" onPress={() => setMsg('Image updated!')} />
            </Card>
          ))}
        </Grid>
      ) : (
        <Card style={styles.homeSettingsCard2}>
          <Row wrap gap={14}>
            {ICONS.map((n) => (
              <Pressable key={n} onPress={() => setIcon(n)} style={[styles.homeSettingsOption, { borderColor: icon === n ? colors.brand : colors.border, backgroundColor: icon === n ? colors.brandTint : '#fff' }]}>
                <Text style={styles.homeSettingsLabel2}>{n} Icon</Text>
                <LinearGradient colors={gradients.brand} style={styles.homeSettingsGradient2}>
                  <Text style={styles.homeSettingsTitle}>R</Text>
                </LinearGradient>
                <Text style={styles.homeSettingsTitle2}>RITZY</Text>
                <Ionicons name={icon === n ? 'checkbox' : 'square-outline'} size={20} color={icon === n ? colors.brand : colors.textSubtle} />
              </Pressable>
            ))}
          </Row>
          <Button title="Save" onPress={() => setMsg(`${icon} icon set as app icon!`)} />
        </Card>
      )}
      <View />
      <SuccessModal message={msg} onClose={() => setMsg(null)} />
    </Page>
  );
}
