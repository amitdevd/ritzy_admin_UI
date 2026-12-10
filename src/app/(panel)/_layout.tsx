import React, { useState } from 'react';
import { Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { Redirect, Slot } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Sidebar } from '@/components/shell/Sidebar';
import { TopBar } from '@/components/shell/TopBar';
import { useAuth } from '@/context/auth';
import { styles } from '@/styles/panel/_layout.styles';

export default function PanelLayout() {
  const { user } = useAuth();
  const { width } = useWindowDimensions();
  const wide = width >= 1024;
  const [collapsed, setCollapsed] = useState(false);
  const [drawer, setDrawer] = useState(false);

  if (!user) return <Redirect href="/login" />;

  return (
    <SafeAreaView style={styles.panelLayoutRow} edges={['top', 'left', 'right']}>
      {wide && <Sidebar collapsed={collapsed} />}
      <View style={styles.panelLayoutFill}>
        <TopBar compact={width < 720} onMenu={() => (wide ? setCollapsed((c) => !c) : setDrawer(true))} />
        <View style={styles.panelLayoutFill2}>
          <Slot />
        </View>
      </View>
      {!wide && drawer && (
        <View style={StyleSheet.absoluteFill}>
          <Pressable style={[StyleSheet.absoluteFill, styles.panelLayoutPressable]} onPress={() => setDrawer(false)} />
          <View style={styles.panelLayoutBlock}>
            <Sidebar collapsed={false} onNavigate={() => setDrawer(false)} />
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}
