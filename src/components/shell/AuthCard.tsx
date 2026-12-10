import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, gradients, shadow } from '@/theme';
import { styles as s } from '@/styles/components/shell/AuthCard.styles';

export function AuthCard({ title, subtitle, children, onBack }: { title: string; subtitle?: string; children: React.ReactNode; onBack?: () => void }) {
  return (
    <View style={[s.card, shadow.card as object]}>
      <LinearGradient colors={gradients.brand} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={s.accent} />
      {onBack && (
        <Pressable onPress={onBack} style={s.back} accessibilityLabel="Back">
          <Ionicons name="arrow-back" size={18} color={colors.text} />
        </Pressable>
      )}
      <Text style={s.title}>{title}</Text>
      {!!subtitle && <Text style={s.sub}>{subtitle}</Text>}
      <View style={s.authCardBlock}>{children}</View>
    </View>
  );
}

export function TextLink({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} hitSlop={6}>
      <Text style={s.textLinkLabel}>{label}</Text>
    </Pressable>
  );
}
