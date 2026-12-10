import React, { useRef } from 'react';
import { Image, Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { CountUp, FadeIn, Float, MapCanvas, webTransition } from '@/components/ui';
import { useAuth } from '@/context/auth';
import { colors, gradients } from '@/theme';
import { landing as s } from '@/styles/app';
import type { IconName } from '@/navigation/menu';

const SERVICES: { icon: IconName; title: string; text: string; tags: string[] }[] = [
  { icon: 'car-sport-outline', title: 'Driver on Demand', text: 'A verified driver for your own car, by the hour.', tags: ['One way', 'Round trip', 'Outstation'] },
  { icon: 'person-outline', title: 'Chauffeur', text: 'A dedicated, uniformed chauffeur on fixed duty hours.', tags: ['Scheduled', 'Weekly', 'Corporate'] },
  { icon: 'bicycle-outline', title: 'Bike Taxi', text: 'Beat the traffic with quick, low-cost bike rides.', tags: ['Instant', 'Drop Me'] },
  { icon: 'repeat-outline', title: 'Routine Rides', text: 'Daily office or school runs with the same trusted driver.', tags: ['Daily', 'Monthly'] },
];

const STEPS: { icon: IconName; title: string; text: string }[] = [
  { icon: 'apps-outline', title: 'Pick a service', text: 'Choose a driver, chauffeur or bike taxi, and when you need it.' },
  { icon: 'shield-checkmark-outline', title: 'Meet your verified driver', text: 'KYC-checked and trained. Share the OTP to start the trip.' },
  { icon: 'wallet-outline', title: 'Ride and pay your way', text: 'Pay by cash, online or wallet, and earn reward coins.' },
];

const SAFETY: { icon: IconName; title: string }[] = [
  { icon: 'alert-circle-outline', title: 'One-tap SOS' },
  { icon: 'people-outline', title: 'Trusted contacts' },
  { icon: 'navigate-outline', title: 'Live trip tracking' },
  { icon: 'id-card-outline', title: 'KYC-verified partners' },
  { icon: 'medkit-outline', title: 'Accident insurance' },
  { icon: 'keypad-outline', title: 'OTP to start and end' },
];

const STATS = [
  { value: '5,000+', label: 'Verified partners' },
  { value: '50,000+', label: 'Rides completed' },
  { value: '4.8', label: 'Average rating' },
  { value: '12', label: 'Cities' },
];

function Section({ id, onY, children, tint }: { id: string; onY: (id: string, y: number) => void; children: React.ReactNode; tint?: boolean }) {
  return (
    <View onLayout={(e) => onY(id, e.nativeEvent.layout.y)} style={[s.section, tint && s.sectionTint]}>
      <View style={s.container}>{children}</View>
    </View>
  );
}

function Heading({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <FadeIn style={s.heading}>
      <Text style={s.kicker}>{kicker}</Text>
      <Text style={s.h2}>{title}</Text>
      {!!sub && <Text style={s.sub}>{sub}</Text>}
    </FadeIn>
  );
}

export default function Landing() {
  const router = useRouter();
  const { user } = useAuth();
  const { width } = useWindowDimensions();
  const wide = width >= 960;
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const ys = useRef<Record<string, number>>({});
  const onY = (id: string, y: number) => (ys.current[id] = y);
  const jump = (id: string) => scroll.current?.scrollTo({ y: Math.max(0, (ys.current[id] ?? 0) - 64), animated: true });
  const openAdmin = () => router.push(user ? '/dashboard' : '/login');

  const NAV = [
    ['services', 'Services'],
    ['how', 'How it works'],
    ['safety', 'Safety'],
    ['admin', 'For operators'],
  ];

  return (
    <View style={s.page}>
      {/* Header */}
      <View style={s.header}>
        <View style={[s.container, s.headerRow]}>
          <Pressable onPress={() => scroll.current?.scrollTo({ y: 0, animated: true })} style={s.brand}>
            <Image source={require('../../assets/brand/logo.png')} style={s.logo} resizeMode="contain" accessibilityLabel="Andy Dev Design" />
          </Pressable>
          {wide && (
            <View style={s.nav}>
              {NAV.map(([id, label]) => (
                <Pressable key={id} onPress={() => jump(id)} style={({ hovered }: any) => [s.navLink, webTransition, hovered && s.navLinkHover]}>
                  <Text style={s.navText}>{label}</Text>
                </Pressable>
              ))}
            </View>
          )}
          <Pressable onPress={openAdmin} style={({ hovered }: any) => [s.cta, webTransition, hovered && s.ctaHover]} accessibilityLabel="Open admin panel">
            <LinearGradient colors={gradients.brand} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.ctaInner}>
              <Ionicons name="grid-outline" size={15} color="#fff" />
              <Text style={s.ctaText}>{user ? 'Go to Dashboard' : 'Admin Panel'}</Text>
            </LinearGradient>
          </Pressable>
        </View>
      </View>

      <ScrollView ref={scroll} style={s.scroll}>
        {/* Hero */}
        <LinearGradient colors={gradients.hero} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.hero}>
          <Float style={s.orbA} distance={40} duration={6000} />
          <Float style={s.orbB} distance={-30} duration={7500} />
          <View style={[s.container, s.heroRow, !wide && s.heroStack]}>
            <FadeIn offset={28} duration={600} style={s.heroCopy}>
              <View style={s.pill}>
                <Ionicons name="sparkles" size={13} color="#fff" />
                <Text style={s.pillText}>Drivers · Chauffeurs · Bike taxis</Text>
              </View>
              <Text style={[s.h1, !wide && s.h1Small]}>Your car. Our professional driver.</Text>
              <Text style={s.heroSub}>Book verified drivers, full-time chauffeurs and bike taxis, on demand, scheduled or outstation. Every trip is safe, tracked and fairly priced.</Text>
              <View style={s.heroCtas}>
                <Pressable onPress={() => jump('download')} style={({ hovered }: any) => [s.btnLight, webTransition, hovered && s.lift]}>
                  <Ionicons name="download-outline" size={17} color={colors.brandDeep} />
                  <Text style={s.btnLightText}>Get the app</Text>
                </Pressable>
                <Pressable onPress={openAdmin} style={({ hovered }: any) => [s.btnGhost, webTransition, hovered && s.lift]}>
                  <Text style={s.btnGhostText}>Open Admin Panel</Text>
                  <Ionicons name="arrow-forward" size={16} color="#fff" />
                </Pressable>
              </View>
            </FadeIn>
            <FadeIn from="scale" delay={200} duration={700} style={s.phoneWrap}>
              <View style={s.phone}>
                <View style={s.notch} />
                <MapCanvas route height={300} pins={[{ x: 24, y: 72, kind: 'pickup', label: 'Pickup' }, { x: 70, y: 30, kind: 'driver', label: '4 min' }]} />
                <View style={s.rideCard}>
                  <View style={s.rideAvatar}>
                    <Ionicons name="person" size={18} color="#fff" />
                  </View>
                  <View style={s.fill}>
                    <Text style={s.rideName}>Suresh is on the way</Text>
                    <Text style={s.rideMeta}>Verified · 4.9 ★ · OTP 2571</Text>
                  </View>
                  <Ionicons name="call" size={18} color={colors.brand} />
                </View>
              </View>
            </FadeIn>
          </View>
        </LinearGradient>

        {/* Stats */}
        <View style={[s.container, s.stats]}>
          {STATS.map((st, i) => (
            <FadeIn key={st.label} delay={i * 90} style={s.stat}>
              <CountUp value={st.value} style={s.statValue} />
              <Text style={s.statLabel}>{st.label}</Text>
            </FadeIn>
          ))}
        </View>

        {/* Services */}
        <Section id="services" onY={onY}>
          <Heading kicker="SERVICES" title="One app for every ride" sub="From a driver for your own car to a quick bike taxi, we've got you covered." />
          <View style={s.grid}>
            {SERVICES.map((sv, i) => (
              <FadeIn key={sv.title} delay={i * 80} from="scale" style={s.gridItem}>
                <View style={s.card}>
                  <LinearGradient colors={gradients.brand} style={s.cardIcon}>
                    <Ionicons name={sv.icon} size={22} color="#fff" />
                  </LinearGradient>
                  <Text style={s.cardTitle}>{sv.title}</Text>
                  <Text style={s.cardText}>{sv.text}</Text>
                  <View style={s.tags}>
                    {sv.tags.map((t) => (
                      <Text key={t} style={s.tag}>
                        {t}
                      </Text>
                    ))}
                  </View>
                </View>
              </FadeIn>
            ))}
          </View>
        </Section>

        {/* How it works */}
        <Section id="how" onY={onY} tint>
          <Heading kicker="HOW IT WORKS" title="On your way in three steps" />
          <View style={s.steps}>
            {STEPS.map((st, i) => (
              <FadeIn key={st.title} delay={i * 120} style={s.step}>
                <Text style={s.stepNum}>0{i + 1}</Text>
                <Ionicons name={st.icon} size={26} color={colors.brand} />
                <Text style={s.cardTitle}>{st.title}</Text>
                <Text style={s.cardText}>{st.text}</Text>
              </FadeIn>
            ))}
          </View>
        </Section>

        {/* Safety */}
        <Section id="safety" onY={onY}>
          <View style={[s.split, !wide && s.heroStack]}>
            <View style={s.fill}>
              <Heading kicker="SAFETY FIRST" title="Safety built into every trip" sub="Every partner is verified, and every ride is tracked from start to finish. Help is a tap away." />
            </View>
            <View style={[s.fill, s.safetyGrid]}>
              {SAFETY.map((it, i) => (
                <FadeIn key={it.title} delay={i * 60} from="left" style={s.safetyItem}>
                  <Ionicons name={it.icon} size={20} color={colors.brand} />
                  <Text style={s.safetyText}>{it.title}</Text>
                </FadeIn>
              ))}
            </View>
          </View>
        </Section>

        {/* Download */}
        <Section id="download" onY={onY} tint>
          <LinearGradient colors={gradients.ink} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[s.band, !wide && s.heroStack]}>
            <Float style={s.bandOrb} distance={24} duration={5000} />
            <View style={s.fill}>
              <Text style={s.bandTitle}>Ride more, earn reward coins</Text>
              <Text style={s.bandSub}>Refer friends and get coins on every ride. Redeem them to your wallet or for brand coupons.</Text>
            </View>
            <View style={s.storeRow}>
              {[
                ['logo-apple', 'Download for iOS'],
                ['logo-google-playstore', 'Download for Android'],
              ].map(([icon, label]) => (
                <Pressable key={label} style={({ hovered }: any) => [s.store, webTransition, hovered && s.lift]}>
                  <Ionicons name={icon as IconName} size={20} color="#fff" />
                  <Text style={s.storeText}>{label}</Text>
                </Pressable>
              ))}
            </View>
          </LinearGradient>
        </Section>

        {/* Admin */}
        <Section id="admin" onY={onY}>
          <View style={[s.split, !wide && s.heroStack]}>
            <View style={s.fill}>
              <Heading kicker="FOR OPERATORS" title="Run everything from one console" sub="Approve drivers, assign rides, watch the live heat map, handle SOS alerts, settle payouts and set fares, all in the admin panel." />
              <Pressable onPress={openAdmin} style={({ hovered }: any) => [s.cta, s.ctaLarge, webTransition, hovered && s.ctaHover]}>
                <LinearGradient colors={gradients.brand} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.ctaInnerLarge}>
                  <Text style={s.ctaTextLarge}>{user ? 'Go to Dashboard' : 'Open Admin Panel'}</Text>
                  <Ionicons name="arrow-forward" size={18} color="#fff" />
                </LinearGradient>
              </Pressable>
            </View>
            <FadeIn from="right" style={s.fill}>
              <View style={s.preview}>
                <LinearGradient colors={gradients.sidebar} style={s.previewSide}>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <View key={i} style={[s.previewLine, i === 0 && s.previewLineActive]} />
                  ))}
                </LinearGradient>
                <View style={s.previewBody}>
                  <LinearGradient colors={gradients.hero} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.previewHero} />
                  <View style={s.previewTiles}>
                    {['Bookings', 'Revenue', 'Drivers'].map((t, i) => (
                      <View key={t} style={s.previewTile}>
                        <Text style={s.previewTileLabel}>{t}</Text>
                        <CountUp value={['1,240', '₹5,00,000', '5,000'][i]} style={s.previewTileValue} />
                      </View>
                    ))}
                  </View>
                  {[0, 1, 2].map((i) => (
                    <View key={i} style={s.previewRow} />
                  ))}
                </View>
              </View>
            </FadeIn>
          </View>
        </Section>

        {/* Footer */}
        <View style={s.footer}>
          <View style={[s.container, s.footerRow]}>
            <View style={s.brand}>
              <Image source={require('../../assets/brand/logo-light.png')} style={s.logo} resizeMode="contain" />
            </View>
            <View style={s.footerLinks}>
              {NAV.map(([id, label]) => (
                <Pressable key={id} onPress={() => jump(id)}>
                  <Text style={s.footerLink}>{label}</Text>
                </Pressable>
              ))}
              <Pressable onPress={openAdmin}>
                <Text style={s.footerLink}>Admin login</Text>
              </Pressable>
            </View>
          </View>
          <Text style={s.copy}>© 2026 · Designed by Andy Dev Design.</Text>
        </View>
      </ScrollView>
    </View>
  );
}
