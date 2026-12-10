import React, { useState } from 'react';
import { Pressable, Text, View, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import {
  AppModal, Avatar, Badge, Button, Card, DateField, Grid, Input, Note, Page, PageHeader, Row, SectionTitle, Select, SuccessModal, Tabs, Toggle,
} from '@/components/ui';
import { colors } from '@/theme';
import { styles } from '@/styles/panel/rides/create-booking.styles';

const HOURS = ['2 Hrs', '3 Hrs', '4 Hrs', '5 Hrs', '6 Hrs', '8 Hrs', '10 Hrs', '12 Hrs'];
const SERVICES = ['One Way', 'Round', 'Outstation'] as const;

export default function CreateBooking() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const [service, setService] = useState<(typeof SERVICES)[number]>('One Way');
  const [hours, setHours] = useState('2 Hrs');
  const [trans, setTrans] = useState<'Manual' | 'Automatic'>('Manual');
  const [pa, setPa] = useState(true);
  const [carIns, setCarIns] = useState(false);
  const [addCust, setAddCust] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [when, setWhen] = useState('Go Now');

  return (
    <Page>
      <PageHeader title="Create Booking for the Customer" subtitle="Admin-created rides are cash only." onBack={() => router.back()} actions={<Button title="Add Customer" icon="person-add-outline" variant="outline" onPress={() => setAddCust(true)} />} />
      <View style={[styles.createBookingBlock, { flexDirection: width >= 1100 ? 'row' : 'column' }]}>
        <View style={styles.createBookingFill}>
          <Card>
            <SectionTitle title="Search Customer" />
            <Input icon="search" placeholder="Search by name or mobile number" right={<Button title="Search" size="sm" />} />
            <Row gap={14} style={styles.createBookingBox}>
              <Avatar name="Saurav Choudhary" size={46} />
              <View style={styles.createBookingFill2}>
                <Text style={styles.createBookingTitle}>Saurav Choudhary</Text>
                <Text style={styles.createBookingMuted}>M - 9856472583 · xyz@gmail.com</Text>
              </View>
              <Badge label="Selected" tone="success" icon="checkmark" />
            </Row>
          </Card>
          <Card>
            <SectionTitle title="Ride" />
            <Tabs tabs={SERVICES} value={service} onChange={setService} size="sm" />
            <View style={styles.createBookingBlock2}>
              <Input label="Pickup Location" icon="radio-button-on" placeholder="D 127, Noida Sec 65" />
              <Input label="Drop Location" icon="location" placeholder="Noida City Center, Sector 39" />
              <Row wrap gap={12}>
                <Select label="When" value={when} options={['Go Now', 'Schedule']} onChange={setWhen} />
                {when === 'Schedule' && (
                  <>
                    <DateField label="Date" />
                    <DateField label="Time" time />
                  </>
                )}
              </Row>
            </View>
          </Card>
          <Card>
            <SectionTitle title="Estimated Usage" />
            <Row wrap gap={10}>
              {HOURS.map((h) => (
                <Pressable key={h} onPress={() => setHours(h)} style={[styles.createBookingOption, { borderColor: hours === h ? colors.brand : colors.border, backgroundColor: hours === h ? colors.brandTint : '#fff' }]}>
                  <Text style={[styles.createBookingLabel, { color: hours === h ? colors.brand : colors.text }]}>{h}</Text>
                </Pressable>
              ))}
            </Row>
            <Text style={styles.createBookingLabel2}>Choose Your Car Transmission Mode</Text>
            <Row gap={14}>
              {(['Manual', 'Automatic'] as const).map((t) => (
                <Pressable key={t} onPress={() => setTrans(t)} style={[styles.createBookingOption2, { borderColor: trans === t ? colors.brand : colors.border, backgroundColor: trans === t ? colors.brandTint : '#fff' }]}>
                  <Ionicons name={t === 'Manual' ? 'git-network-outline' : 'flash-outline'} size={28} color={trans === t ? colors.brand : colors.textMuted} />
                  <Text style={styles.createBookingLabel}>{t}</Text>
                </Pressable>
              ))}
            </Row>
            <Input label="Car Number" placeholder="DL 3C AB 4521" containerStyle={styles.createBookingField} />
          </Card>
        </View>
        <View style={[styles.createBookingBlock3, { width: width >= 1100 ? 380 : undefined }]}>
          <Card>
            <SectionTitle title="Ritzy Secure" />
            <View style={styles.createBookingBlock4}>
              <Row style={styles.createBookingRow}>
                <Row gap={8}>
                  <Ionicons name="shield-checkmark-outline" size={18} color={colors.brand} />
                  <Text>Personal Accident Insurance</Text>
                </Row>
                <Toggle value={pa} onChange={setPa} />
              </Row>
              <Row style={styles.createBookingRow}>
                <Row gap={8}>
                  <Ionicons name="car-outline" size={18} color={colors.brand} />
                  <Text>Car Insurance</Text>
                </Row>
                <Toggle value={carIns} onChange={setCarIns} />
              </Row>
            </View>
          </Card>
          <Card>
            <SectionTitle title="Fare Summary" />
            {[['Base fare', '₹350'], ['Insurance', pa ? '₹20' : '₹0'], ['Platform fee', '₹20'], ['GST (5%)', '₹20']].map(([k, v]) => (
              <Row key={k} style={styles.createBookingRow2}>
                <Text style={styles.createBookingMuted}>{k}</Text>
                <Text>{v}</Text>
              </Row>
            ))}
            <Row style={styles.createBookingRow3}>
              <Text style={styles.createBookingTitle2}>Total (Cash)</Text>
              <Text style={styles.createBookingTitle3}>₹{pa ? 410 : 390}</Text>
            </Row>
            <Button title="Create Booking" size="lg" full onPress={() => setMsg('Ride booking for the customer has been created successfully!')} style={styles.createBookingButton} />
          </Card>
          <Note>
            Once the request is created it goes to nearby drivers and chauffeurs. If none are available, the admin can assign one manually from the booking section. Ride details are sent to the customer by SMS and email, including the start and end OTP. Sub admins can only see and manage rides they created, in the active bookings section.
          </Note>
        </View>
      </View>

      <AppModal visible={addCust} onClose={() => setAddCust(false)} title="Add Customer">
        <Grid min={200} gap={12}>
          <Input label="First Name*" />
          <Input label="Last Name" />
          <Input label="Mobile Number*" keyboardType="phone-pad" />
          <Input label="Email Id" />
        </Grid>
        <Button title="Create Account" onPress={() => { setAddCust(false); setMsg('Customer Account Created Successfully!'); }} style={styles.createBookingButton2} />
      </AppModal>
      <SuccessModal message={msg} onClose={() => setMsg(null)} />
    </Page>
  );
}
