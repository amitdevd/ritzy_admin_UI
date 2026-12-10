import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { THEMES, applyTheme, colors, currentThemeId } from '@/theme';
import { styles as s } from '@/styles/components/shell/ThemePicker.styles';

/** Grid of theme presets; each card is a mini preview (sidebar, hero, button). */
export function ThemePicker() {
  return (
    <View style={s.grid}>
      {THEMES.map((t) => {
        const active = t.id === currentThemeId;
        return (
          <Pressable
            key={t.id}
            onPress={() => !active && applyTheme(t.id)}
            accessibilityLabel={`${t.name} theme`}
            style={({ hovered }: any) => [s.card, { borderColor: active ? t.brand : hovered ? t.brandBright : colors.border }]}
          >
            <View style={[s.preview, { backgroundColor: t.bg }]}>
              <LinearGradient colors={t.sidebarGrad} style={s.side}>
                {[0, 1, 2, 3].map((i) => (
                  <View key={i} style={[s.line, i === 0 && { backgroundColor: t.brand }]} />
                ))}
              </LinearGradient>
              <View style={s.themePickerFill}>
                <LinearGradient colors={t.heroGrad} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.hero} />
                <View style={s.themePickerRow}>
                  <View style={[s.tile, { borderColor: t.border }]} />
                  <View style={[s.tile, { borderColor: t.border }]} />
                </View>
                <LinearGradient colors={t.brandGrad} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={s.btn} />
              </View>
            </View>
            <View style={s.label}>
              <Text style={s.themePickerLabel}>{t.name}</Text>
              {active && <Ionicons name="checkmark-circle" size={18} color={t.brand} />}
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}
