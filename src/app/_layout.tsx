import React from 'react';
import { View } from 'react-native';
import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from '@/context/auth';
import { rootLayout as styles } from '@/styles/app';
import * as Font from 'expo-font';

// Load the icon font from our own assets/fonts folder before any icon renders.
// @expo/vector-icons would otherwise fetch it from assets/node_modules/@expo/...,
// a path some hosts (Netlify) skip on upload, which leaves every icon blank.
Font.loadAsync({ ionicons: require('../../assets/fonts/Ionicons.ttf') });

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <StatusBar style="dark" />
        <View style={styles.rootLayoutFill}>
          <Slot />
        </View>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
