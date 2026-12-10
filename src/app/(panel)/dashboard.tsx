import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Button, Card, CountUp, DateField, Float, Grid, Page, Row, SectionTitle, StatCard, webTransition } from '@/components/ui';
import { colors, gradients } from '@/theme';
import { styles as st } from '@/styles/panel/dashboard.styles';

type Split = { title: string; total: number; active: number; scheduled?: number; completed: number; cancelled: number; pending: number };

const DRIVER: Split[] = [
  { title: 'One Way', total: 30, active: 10, scheduled: 5, completed: 10, cancelled: 3, pending: 2 },
  { title: 'Round', total: 20, active: 5, scheduled: 5, completed: 5, cancelled: 3, pending: 2 },
  { title: 'Outstation', total: 40, active: 10, scheduled: 5, completed: 10, cancelled: 5, pending: 10 },
];

function BookingCard({ s, onPress }: { s: Split; onPress: () => void }) {
  const cells: [string, number][] = [
    ['Active', s.active],
    ...(s.scheduled !== undefined ? ([['Scheduled', s.scheduled]] as [string, number][]) : []),
    ['Completed', s.completed],
    ['Cancelled', s.cancelled],
    ['Pending', s.pending],
  ];
  return (
    <Pressable onPress={onPress} style={({ hovered }: any) => [st.bcard, webTransition, hovered && st.bookingCardPressable]}>
      <Row style={st.bookingCardRow}>
        <Text style={st.bTitle}>{s.title}</Text>
        <LinearGradient colors={gradients.brand} style={st.bTotal}>
          <CountUp value={s.total} style={st.bookingCardBlock} />
        </LinearGradient>
      </Row>
      <View style={st.bGrid}>
        {cells.map(([k, v]) => (
          <View key={k} style={st.bCell}>
            <CountUp value={v} style={st.bVal} />
            <Text style={st.bKey} numberOfLines={1}>{k}</Text>
          </View>
        ))}
      </View>
      <Row gap={4} style={st.bookingCardRow2}>
        <Text style={st.bookingCardLabel}>View</Text>
        <Ionicons name="arrow-forward" size={13} color={colors.brand} />
      </Row>
    </Pressable>
  );
}

export default function Dashboard() {
  const router = useRouter();
  const [updated, setUpdated] = useState(new Date());
  const go = (href: string) => () => router.push(href as any);

  return (
    <Page>
      <LinearGradient colors={gradients.hero} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={st.hero}>
        <Float style={st.orb} distance={36} duration={6000} />
        <View style={st.dashboardFill}>
          <Text style={st.heroKicker}>WELCOME TO DASHBOARD</Text>
          <Text style={st.heroTitle}>Good to see you. Here's Ritzy today.</Text>
          <Text style={st.heroSub}>Tap any stat to open its module. The time filter applies to Driver, Chauffeur and Bike ride booking stats.</Text>
        </View>
        <View style={st.filterCard}>
          <Row wrap gap={8}>
            <DateField placeholder="From date" />
            <DateField placeholder="To date" />
          </Row>
          <Row wrap gap={8}>
            <DateField time placeholder="From" />
            <DateField time placeholder="To" />
          </Row>
          <Row gap={8}>
            <Button title="Apply" size="sm" />
            <Button title="Reset" size="sm" variant="ghost" />
            <Pressable onPress={() => setUpdated(new Date())} style={st.dashboardRow}>
              <Ionicons name="refresh" size={15} color={colors.brand} />
              <Text style={st.dashboardMuted}>
                Updated {updated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </Text>
            </Pressable>
          </Row>
        </View>
      </LinearGradient>

      <Card>
        <SectionTitle title="Driver Service Booking Stats" subtitle="One way, round trip and outstation" />
        <Grid min={240}>{DRIVER.map((s) => <BookingCard key={s.title} s={s} onPress={go('/rides/bookings')} />)}</Grid>
      </Card>

      <Card>
        <SectionTitle title="Chauffeur Service Booking Stats" />
        <Grid min={240}>{DRIVER.map((s) => <BookingCard key={s.title} s={s} onPress={go('/rides/bookings')} />)}</Grid>
      </Card>

      <Grid min={320}>
        <Card>
          <SectionTitle title="Bike Taxi Booking Stats" />
          <BookingCard s={{ title: 'Total Bookings', total: 40, active: 10, completed: 10, cancelled: 10, pending: 10 }} onPress={go('/rides/bike-bookings')} />
        </Card>
        <Card>
          <SectionTitle title="Drop Me Bookings" />
          <BookingCard s={{ title: 'Total Bookings', total: 20, active: 10, completed: 10, cancelled: 0, pending: 0 }} onPress={go('/rides/bike-bookings')} />
          <View style={st.cab}>
            <Ionicons name="car-outline" size={16} color={colors.brand} />
            <Text style={st.dashboardLabel}>Cab Requests (10)</Text>
          </View>
        </Card>
      </Grid>

      <Card>
        <SectionTitle title="Revenue Stats" />
        <Row wrap gap={14}>
          <StatCard accent label="Total Revenue" value="₹5,00,000" icon="trending-up" onPress={go('/finance/revenue')} hint="All services" />
          <StatCard label="Driver Ride Revenue" value="₹10,000" icon="car-sport-outline" hint="One way ₹5k · Round ₹2.5k · Out ₹2.5k" onPress={go('/finance/revenue')} />
          <StatCard label="Chauffeur Ride Revenue" value="₹10,000" icon="person-outline" hint="One way ₹5k · Round ₹2.5k · Out ₹2.5k" onPress={go('/finance/revenue')} />
          <StatCard label="Bike Taxi Revenue" value="₹10,000" icon="bicycle-outline" onPress={go('/finance/revenue')} />
          <StatCard label="Total Donation Received" value="₹10,000" icon="heart-outline" />
        </Row>
      </Card>

      <Grid min={420}>
        <Card>
          <SectionTitle title="Customer Stats" />
          <Row wrap gap={12}>
            <StatCard label="Total Users" value="5,000" icon="people-outline" onPress={go('/users/customers')} />
            <StatCard label="New Users" value="2,500" icon="person-add-outline" />
            <StatCard label="Total Online" value="2,500" icon="radio-button-on-outline" onPress={go('/rides/heat-map')} />
            <StatCard label="On Ride Users" value="2,500" icon="navigate-outline" onPress={go('/rides/heat-map')} />
          </Row>
        </Card>
        <Card>
          <SectionTitle title="Support Tickets Generated" />
          <Row wrap gap={12}>
            <StatCard label="Total Tickets Raised" value="30" icon="chatbubbles-outline" onPress={go('/company/support')} />
            <StatCard label="Tickets Pending" value="5" icon="hourglass-outline" />
            <StatCard label="Tickets Resolved" value="25" icon="checkmark-done-outline" />
          </Row>
        </Card>
      </Grid>

      {[
        { title: 'Driver Stats', href: '/users/drivers', total: 'Total Drivers' },
        { title: 'Chauffeur Stats', href: '/users/chauffeurs', total: 'Total Chauffeurs' },
        { title: 'Bike Rider Stats', href: '/users/bike-riders', total: 'Total Riders' },
      ].map((g) => (
        <Card key={g.title}>
          <SectionTitle title={g.title} />
          <Row wrap gap={12}>
            <StatCard label={g.total} value="5,000" icon="id-card-outline" onPress={go(g.href)} />
            <StatCard label="New" value="2,500" icon="sparkles-outline" />
            <StatCard label="Total Online" value="250" icon="radio-button-on-outline" onPress={go('/rides/heat-map')} />
            <StatCard label="Total Offline" value="25" icon="radio-button-off-outline" onPress={go('/rides/heat-map')} />
            <StatCard label="Pending for Approval" value="10" icon="time-outline" hint="Rejected: 5" onPress={go(g.href)} />
          </Row>
        </Card>
      ))}
    </Page>
  );
}
