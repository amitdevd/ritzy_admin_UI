import React from 'react';
import { Image, Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { Slot, useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Ionicons from '@expo/vector-icons/Ionicons';
import { colors, gradients } from '@/theme';
import { FadeIn, Float } from '@/components/ui/motion';
import { authLayout as s } from '@/styles/auth';

/** Split-screen auth shell: magenta→ink gradient hero with the brand logo, form card on the right. */
export default function AuthLayout() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const wide = width >= 900;
  return (
    <View style={s.authLayoutRow}>
      {wide && (
        <LinearGradient colors={gradients.hero} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.hero}>
          <Float style={s.orb1} distance={30} duration={5500} />
          <Float style={s.orb2} distance={-24} duration={7000} />
          <View style={s.logoCard}>
            <Image source={require('../../../assets/brand/logo.png')} style={s.authLayoutImage} resizeMode="contain" accessibilityLabel="Andy Dev Design" />
          </View>
          <Text style={s.heroTitle}>Admin Console</Text>
          <Text style={s.heroSub}>Drivers, chauffeurs, bike taxis, bookings, payouts and safety. One control room.</Text>
          <View style={s.authLayoutBlock}>
            {[
              ['shield-checkmark', 'Two-factor login for admins & sub-admins'],
              ['pulse', 'Live heat map and SOS monitoring'],
              ['stats-chart', 'Revenue, payouts and exportable reports'],
            ].map(([icon, t]) => (
              <View key={t} style={s.authLayoutRow2}>
                <View style={s.featIcon}>
                  <Ionicons name={icon as any} size={16} color="#fff" />
                </View>
                <Text style={s.authLayoutText}>{t}</Text>
              </View>
            ))}
          </View>
        </LinearGradient>
      )}
      <ScrollView style={s.authLayoutScroll} contentContainerStyle={s.formSide}>
        <Pressable onPress={() => router.push('/')} style={s.home} accessibilityLabel="Back to website">
          <Ionicons name="arrow-back" size={15} color={colors.brand} />
          <Text style={s.homeText}>Back to website</Text>
        </Pressable>
        {!wide && <Image source={require('../../../assets/brand/logo.png')} style={s.authLayoutImage2} resizeMode="contain" />}
        <FadeIn from="up" offset={24} duration={500} style={s.authLayoutBlock2}>
          <Slot />
        </FadeIn>
      </ScrollView>
    </View>
  );
}
