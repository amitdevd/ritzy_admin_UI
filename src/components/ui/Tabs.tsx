import React, { useEffect, useRef, useState } from 'react';
import { Animated, LayoutRectangle, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, gradients } from '@/theme';
import { webTransition } from './motion';
import { styles as s } from '@/styles/components/ui/Tabs.styles';

/** Segmented tabs; the gradient pill slides to the active tab. */
export function Tabs<T extends string>({
  tabs,
  value,
  onChange,
  size = 'md',
}: {
  tabs: readonly T[];
  value: T;
  onChange: (t: T) => void;
  size?: 'sm' | 'md';
}) {
  const [layouts, setLayouts] = useState<Record<number, LayoutRectangle>>({});
  const x = useRef(new Animated.Value(0)).current;
  const w = useRef(new Animated.Value(0)).current;
  const placed = useRef(false);
  const idx = Math.max(0, tabs.indexOf(value));
  const target = layouts[idx];

  useEffect(() => {
    if (!target) return;
    if (!placed.current) {
      // First measurement: jump into place, no slide.
      x.setValue(target.x);
      w.setValue(target.width);
      placed.current = true;
      return;
    }
    Animated.parallel([
      Animated.spring(x, { toValue: target.x, friction: 9, tension: 110, useNativeDriver: false }),
      Animated.spring(w, { toValue: target.width, friction: 9, tension: 110, useNativeDriver: false }),
    ]).start();
  }, [target?.x, target?.width]);

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.tabsContent}>
      <View style={[s.wrap, size === 'sm' && s.tabsBlock]}>
        {placed.current || target ? (
          <Animated.View pointerEvents="none" style={[s.pill, { left: x, width: w, top: size === 'sm' ? 3 : 4, bottom: size === 'sm' ? 3 : 4 }]}>
            <LinearGradient colors={gradients.brand} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
          </Animated.View>
        ) : null}
        {tabs.map((t, i) => {
          const active = t === value;
          return (
            <Pressable
              key={t}
              onPress={() => onChange(t)}
              onLayout={(e) => {
                const l = e.nativeEvent.layout;
                setLayouts((p) => (p[i]?.x === l.x && p[i]?.width === l.width ? p : { ...p, [i]: l }));
              }}
              style={({ hovered }: any) => [s.tab, webTransition, size === 'sm' && s.tabSm, !active && hovered && s.tabsPressable]}
            >
              <Text style={[s.text, size === 'sm' && s.tabsText, active && s.tabsText2]} numberOfLines={1}>
                {t}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
}
