import React, { useState } from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { usePathname, useRouter } from 'expo-router';
import { colors, gradients, shadow } from '@/theme';
import { findTitle } from '@/navigation/menu';
import { useAuth } from '@/context/auth';
import { AppModal, Avatar, Badge, IconButton } from '@/components/ui';
import { ThemePicker } from './ThemePicker';
import { Pulse } from '@/components/ui/motion';
import { topBar as s } from '@/styles/shell';

export function TopBar({ onMenu, compact }: { onMenu: () => void; compact: boolean }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, signOut } = useAuth();
  const [menu, setMenu] = useState(false);
  const [themes, setThemes] = useState(false);
  const { title } = findTitle(pathname);

  return (
    <View style={s.bar}>
      <IconButton icon="menu" onPress={onMenu} color={colors.text} label="Toggle menu" />
      <View style={s.topBarFill}>
        <Text style={s.crumb} numberOfLines={1}>
          Admin <Text style={s.topBarMuted}>/</Text> <Text style={s.topBarText}>{title}</Text>
        </Text>
      </View>
      {!compact && (
        <Pressable onPress={() => router.push('/rides/create-booking')} style={[s.cta, shadow.glow as object]}>
          <LinearGradient colors={gradients.brand} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.ctaInner}>
            <Ionicons name="add" size={16} color="#fff" />
            <Text style={s.topBarLabel}>Create Booking</Text>
          </LinearGradient>
        </Pressable>
      )}
      <IconButton icon="color-palette-outline" onPress={() => setThemes(true)} color={colors.text} label="Change theme" />
      <IconButton icon="notifications-outline" badge={2} onPress={() => router.push('/alerts/notifications')} color={colors.text} label="Notifications" />
      <Pressable onPress={() => router.push('/alerts/sos')} style={s.sos} accessibilityLabel="SOS alerts">
        <Pulse color={colors.danger} size={58} style={s.topBarBlock} duration={1400} />
        <Text style={s.sosText}>SOS</Text>
        <View style={s.sosCount}>
          <Text style={s.topBarTitle}>2</Text>
        </View>
      </Pressable>
      <Pressable onPress={() => setMenu(true)} style={s.profile}>
        <Avatar name={user?.name ?? 'Admin'} size={34} />
        {!compact && (
          <View>
            <Text style={s.topBarLabel2}>{user?.name ?? 'Admin'}</Text>
            <Text style={s.topBarMuted2}>{user?.role === 'subadmin' ? 'Sub Admin' : 'Super Admin'}</Text>
          </View>
        )}
      </Pressable>

      <AppModal visible={themes} onClose={() => setThemes(false)} title="Choose a theme" width={520}>
        <ThemePicker />
      </AppModal>

      <Modal transparent visible={menu} animationType="fade" onRequestClose={() => setMenu(false)}>
        <Pressable style={s.topBarFill} onPress={() => setMenu(false)}>
          <View style={s.dropdown}>
            <View style={s.topBarBlock2}>
              <Text style={s.topBarLabel3}>{user?.name}</Text>
              <Badge label={user?.role === 'subadmin' ? 'Sub Admin' : 'Super Admin'} tone="brand" />
            </View>
            {[
              { icon: 'person-circle-outline', label: 'Account Settings', on: () => router.push('/company/account') },
              { icon: 'globe-outline', label: 'Visit Website', on: () => router.push('/') },
              {
                icon: 'log-out-outline',
                label: 'Logout',
                on: () => {
                  signOut();
                  router.replace('/login');
                },
              },
            ].map((m) => (
              <Pressable
                key={m.label}
                onPress={() => {
                  setMenu(false);
                  m.on();
                }}
                style={({ hovered }: any) => [s.ddItem, hovered && s.topBarPressable]}
              >
                <Ionicons name={m.icon as any} size={18} color={m.label === 'Logout' ? colors.danger : colors.text} />
                <Text style={[s.topBarLabel4, { color: m.label === 'Logout' ? colors.danger : colors.text }]}>{m.label}</Text>
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}
