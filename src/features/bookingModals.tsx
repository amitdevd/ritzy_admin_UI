import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import {
  AppModal, Avatar, Button, CANCEL_REASONS, DataTable, Input, KeyValue, MapCanvas, Note, OtpInput, ReasonModal, Row,
  SendMessageModal, Stars, StatusPill,
} from '@/components/ui';
import { overlay } from '@/components/ui/motion';
import { name, phone } from '@/data/mock';
import { colors } from '@/theme';
import { bookingModals as styles } from '@/styles/features';

export type BookingModal =
  | 'trip' | 'payment' | 'safety' | 'dropme' | 'images' | 'end' | 'cancel' | 'assign' | 'reserved' | 'ratings'
  | 'message' | 'track' | 'newPickup' | 'rideDetails' | null;

export interface BookingLike {
  id: string;
  customer: string;
  dateTime: string;
}

const LOREM = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.';

function AssignList({ title, cta, onDone }: { title: string; cta: string; onDone: () => void }) {
  const [sel, setSel] = useState(1);
  const drivers = [0, 1, 2, 3].map((i) => ({ n: name(i + 40), st: i === 0 ? 'On Ride' : 'Idle' }));
  return (
    <View style={styles.assignListBlock}>
      <Text style={styles.assignListMuted}>{title}</Text>
      <Input icon="search" placeholder="Search Driver / Chauffeur" />
      {drivers.map((d, i) => (
        <Pressable key={i} onPress={() => setSel(i)} style={[styles.assignListOption, { borderColor: sel === i ? colors.brand : colors.border, backgroundColor: sel === i ? colors.brandTint : '#fff' }]}>
          <Avatar name={d.n} size={30} />
          <Text style={styles.assignListLabel}>{d.n}</Text>
          <StatusPill status={d.st} />
          <Ionicons name={sel === i ? 'radio-button-on' : 'radio-button-off'} size={18} color={sel === i ? colors.brand : colors.textSubtle} />
        </Pressable>
      ))}
      <Button title={cta} onPress={onDone} style={styles.assignListButton} />
    </View>
  );
}

export function BookingModals({
  modal,
  row,
  bike,
  onClose,
  onDone,
}: {
  modal: BookingModal;
  row: BookingLike | null;
  bike?: boolean;
  onClose: () => void;
  onDone: (msg: string) => void;
}) {
  if (!row) return null;
  const person = bike ? 'Rider' : 'Driver/Chauffeur';
  return (
    <>
      <AppModal visible={modal === 'trip'} onClose={onClose} title="Trip Details" width={560}>
        <KeyValue
          rows={[
            ['Pickup Location', 'Sector 62, Block D 142, Noida'],
            ['New Pickup Location', <Text key="np" style={styles.bookingModalsLabel}>Sector 63, Gate 2, Noida</Text>],
            ['Stops', 'Sector 18 Metro'],
            ['Drop Location', 'Noida City Centre, Sector 32'],
            ['Schedule Date & Time', '12/12/2026 at 2:00 PM'],
            ['Usage Hours', '2 Hours'],
            ['Car Type', 'SUV'],
            ['Transmission Type', 'Manual'],
            ['Personal Insurance Opted', 'Yes'],
            ['Car Insurance Opted', 'No'],
            ['Fare', '₹400'],
            ['Pickup Note', LOREM],
          ]}
        />
      </AppModal>

      <AppModal visible={modal === 'newPickup'} onClose={onClose} title="New Pickup Location Marked" width={480}>
        <Text style={styles.bookingModalsText}>
          <Text style={styles.bookingModalsLabel2}>Noida Sec 62, Block D 142</Text> is the new pickup location marked by the {person.toLowerCase()}.
        </Text>
        <Note>The marked location is outside the 2 km radius. Verify the new location with the arrived {person.toLowerCase()} before approving.</Note>
        <Row style={styles.bookingModalsRow}>
          <Button title="Cancel Ride" variant="danger" onPress={() => onDone('Ride Cancelled Successfully!')} />
          <Button title="Approve" variant="success" onPress={() => onDone('New pickup location approved!')} />
        </Row>
      </AppModal>

      <AppModal visible={modal === 'payment'} onClose={onClose} title="View Payment Summary" width={440}>
        <KeyValue
          rows={[
            ['Ride Amount', '₹600'],
            ['Admin Commission', '₹100'],
            [`${bike ? 'Rider' : 'Driver'} Earnings`, '₹400'],
            ['TAX', '₹50'],
            ['Applied Coupon & Discount', '₹30'],
            ...(!bike ? ([['Donated Amount (if any)', '₹30']] as [string, string][]) : []),
            [`Tip Paid by Customer to ${bike ? 'Rider' : 'Driver'}`, '₹20'],
          ]}
        />
      </AppModal>

      <AppModal visible={modal === 'safety'} onClose={onClose} title="View Safety Note Questionnaire" width={560}>
        {['Did the driver ask for extra money?', 'Did the driver ask you to go offline?'].map((q, i) => (
          <View key={q} style={styles.bookingModalsBox}>
            <Row style={styles.bookingModalsRow2}>
              <Text style={styles.bookingModalsLabel3}>{q}</Text>
              <StatusPill status={i ? 'Completed' : 'Pending'} />
            </Row>
            <Text style={styles.bookingModalsMuted}>{LOREM}</Text>
          </View>
        ))}
      </AppModal>

      <AppModal visible={modal === 'dropme' || modal === 'rideDetails'} onClose={onClose} title={modal === 'dropme' ? 'Drop Me Request' : 'Ride Details'} width={600}>
        <Row style={styles.bookingModalsRow3} gap={18}>
          <View style={styles.bookingModalsFill}>
            <KeyValue
              rows={[
                ['Ride Id', '121494'],
                ['Date & Time', '12/12/2026'],
                ['Rider Name', 'Suraj'],
                ['Mobile Number', '123456789'],
                ['Bike Number', 'DL 5S LM 23547'],
                ['Ride Fare', '₹50'],
                ['Ride Status', <StatusPill key="s" status="On its way" />],
                ['Pickup Location', 'Sector 18, Noida · 2:00 PM'],
                ['Drop Location', 'Sector 62, Noida · 2:30 PM'],
                ['Distance', '5 KM'],
              ]}
            />
          </View>
          <View style={styles.bookingModalsBlock}>
            <Avatar name="Suraj Kumar" size={64} />
            <Text style={styles.bookingModalsMuted2}>DP Id: 12547</Text>
            <Text style={styles.bookingModalsMuted2}>Ride PIN · 2571</Text>
          </View>
        </Row>
        <Button title="Track" icon="navigate" onPress={onClose} style={styles.bookingModalsButton} />
      </AppModal>

      <AppModal visible={modal === 'images'} onClose={onClose} title="Images" width={720}>
        <Row wrap gap={14}>
          {['Driver Selfie', 'Car Front', 'Car Rear', 'Car Left Side', 'Car Right Side', 'Video'].map((t) => (
            <View key={t} style={styles.bookingModalsBlock}>
              <View style={styles.bookingModalsBox2}>
                <Ionicons name={t === 'Video' ? 'play-circle' : t === 'Driver Selfie' ? 'person' : 'car-sport'} size={34} color={colors.brandBright} />
              </View>
              <Text style={styles.bookingModalsMuted2}>{t}</Text>
            </View>
          ))}
        </Row>
      </AppModal>

      <AppModal visible={modal === 'end'} onClose={onClose} title="End the Active Trip" width={440}>
        <Text style={styles.bookingModalsText2}>Enter the 4-digit trip end code to end the ride</Text>
        <OtpInput length={4} />
        <Button title="Submit" onPress={() => onDone('Trip Ended Successfully!')} style={styles.bookingModalsButton2} />
      </AppModal>

      <ReasonModal
        visible={modal === 'cancel'}
        title="Cancel Ride"
        question="Are you sure you want to cancel this ride?"
        reasons={CANCEL_REASONS}
        onClose={onClose}
        onSubmit={() => onDone('Ride Cancelled Successfully!')}
      />

      <AppModal visible={modal === 'assign'} onClose={onClose} title={`Assign / Re-assign ${person}`} width={480}>
        <AssignList title={`Choose the ${person.toLowerCase()} for this ride`} cta="Assign" onDone={() => onDone(`${person} Assigned Successfully!`)} />
      </AppModal>

      <AppModal visible={modal === 'reserved'} onClose={onClose} title="Reserved Drivers List" width={620}>
        <DataTable
          serial={false}
          data={[0, 1].map((i) => ({ n: name(i + 50), id: `${13354 + i}`, m: phone(i + 50) }))}
          columns={[
            { key: 'n', title: 'Driver Name', width: 160 },
            { key: 'id', title: 'Driver Id', width: 100 },
            { key: 'm', title: 'Mobile Number', width: 140 },
            { key: 'a', title: 'Action', width: 90, render: () => <Button title="View" size="sm" variant="secondary" /> },
          ]}
        />
      </AppModal>

      <AppModal visible={modal === 'ratings'} onClose={onClose} title="View Ratings" width={560}>
        {[[`${bike ? 'Rider' : 'Driver'} Rating`, 4.5], ['Customer Rating', 4.5]].map(([k, v]) => (
          <View key={k as string} style={styles.bookingModalsBlock2}>
            <Row style={styles.bookingModalsRow2}>
              <Text style={styles.bookingModalsLabel2}>{k}</Text>
              <Stars value={v as number} size={18} />
            </Row>
            <Text style={styles.bookingModalsMuted3}>{LOREM} {LOREM}</Text>
          </View>
        ))}
        <Text style={styles.bookingModalsLabel4}>Service Feedback</Text>
        <Row wrap gap={8}>
          {['On time', 'Polite', 'Clean car', 'Safe driving'].map((t) => (
            <View key={t} style={styles.bookingModalsBox3}>
              <Text style={styles.bookingModalsLabel5}>{t}</Text>
            </View>
          ))}
        </Row>
      </AppModal>

      <AppModal visible={modal === 'track'} onClose={onClose} title={`${person}: Suresh · DP ID 1245 (ETA 8 min)`} width={820}>
        <MapCanvas route height={380} pins={[{ x: 22, y: 72, kind: 'pickup', label: 'Pickup' }, { x: 72, y: 28, kind: bike ? 'bike' : 'driver', label: 'Suresh' }]} />
      </AppModal>

      <SendMessageModal visible={modal === 'message'} to={row.customer} onClose={onClose} onSend={() => onDone('Message Sent Successfully!')} />
    </>
  );
}

overlay(BookingModals);
