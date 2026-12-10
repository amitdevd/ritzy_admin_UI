import React, { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Platform, StyleProp, Text, TextStyle, ViewStyle } from 'react-native';
import { motion as styles } from '@/styles/ui';

/** Native driver on iOS/Android; the web build animates with JS. */
export const ND = Platform.OS !== 'web';

/** Smooth hover/press transitions for web (ignored on native). */
export const webTransition: ViewStyle =
  Platform.OS === 'web' ? ({ transitionProperty: 'transform, box-shadow, background-color, border-color, opacity', transitionDuration: '180ms', transitionTimingFunction: 'ease-out' } as any) : {};

/** Honour the OS "reduce motion" setting: when it's on, everything renders in its final state. */
export function useReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    let alive = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((v) => alive && setReduce(v))
      .catch(() => {});
    const sub = AccessibilityInfo.addEventListener?.('reduceMotionChanged', setReduce);
    return () => {
      alive = false;
      sub?.remove?.();
    };
  }, []);
  return reduce;
}

type From = 'up' | 'down' | 'left' | 'right' | 'scale' | 'pop';

/** Fades and slides its children in once, when mounted. */
export function FadeIn({
  children,
  delay = 0,
  duration = 420,
  offset = 16,
  from = 'up',
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  offset?: number;
  from?: From;
  style?: StyleProp<ViewStyle>;
}) {
  const reduce = useReducedMotion();
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (reduce) {
      v.setValue(1);
      return;
    }
    const anim =
      from === 'pop'
        ? Animated.spring(v, { toValue: 1, delay, friction: 5, tension: 90, useNativeDriver: ND })
        : Animated.timing(v, { toValue: 1, duration, delay, easing: Easing.out(Easing.cubic), useNativeDriver: ND });
    anim.start();
    return () => anim.stop();
  }, [reduce]);

  const range = (a: number, b: number) => v.interpolate({ inputRange: [0, 1], outputRange: [a, b] });
  const transform =
    from === 'up' ? [{ translateY: range(offset, 0) }]
    : from === 'down' ? [{ translateY: range(-offset, 0) }]
    : from === 'left' ? [{ translateX: range(-offset, 0) }]
    : from === 'right' ? [{ translateX: range(offset, 0) }]
    : from === 'pop' ? [{ scale: range(0.4, 1) }]
    : [{ scale: range(0.94, 1) }];
  const opacity = from === 'pop' ? v.interpolate({ inputRange: [0, 0.4, 1], outputRange: [0, 1, 1] }) : v;

  return <Animated.View style={[style, { opacity, transform }]}>{children}</Animated.View>;
}

/** Counts a number up from zero, keeping any prefix/suffix: "₹5,00,000", "2,500", "15 min". */
export function CountUp({ value, style, duration = 900 }: { value: string | number; style?: StyleProp<TextStyle>; duration?: number }) {
  const str = String(value);
  const m = str.match(/^(\D*?)([\d,]+(?:\.\d+)?)(.*)$/);
  const reduce = useReducedMotion();
  const target = m ? Number(m[2].replace(/,/g, '')) : 0;
  const dec = m && m[2].includes('.') ? m[2].split('.')[1].length : 0;
  const [n, setN] = useState(m && !reduce ? 0 : target);
  const v = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!m || reduce) {
      setN(target);
      return;
    }
    v.setValue(0);
    const id = v.addListener(({ value: x }) => setN(dec ? Number((x * target).toFixed(dec)) : Math.round(x * target)));
    const anim = Animated.timing(v, { toValue: 1, duration, easing: Easing.out(Easing.cubic), useNativeDriver: false });
    anim.start();
    return () => {
      anim.stop();
      v.removeListener(id);
    };
  }, [str, reduce]);

  if (!m) return <Text style={style}>{str}</Text>;
  const grouped = dec ? n.toFixed(dec) : m[2].includes(',') ? n.toLocaleString('en-IN') : String(n);
  return (
    <Text style={style}>
      {m[1]}
      {grouped}
      {m[3]}
    </Text>
  );
}

/** Expanding ring that loops forever: alerts, live markers. */
export function Pulse({ color, size, style, duration = 1600 }: { color: string; size: number; style?: StyleProp<ViewStyle>; duration?: number }) {
  const reduce = useReducedMotion();
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (reduce) return;
    const loop = Animated.loop(Animated.timing(v, { toValue: 1, duration, easing: Easing.out(Easing.quad), useNativeDriver: ND }));
    loop.start();
    return () => loop.stop();
  }, [reduce]);
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.pulseOverlay, { width: size, height: size, borderRadius: size / 2, backgroundColor: color },
        style,
        {
          opacity: reduce ? 0.25 : v.interpolate({ inputRange: [0, 1], outputRange: [0.55, 0] }),
          transform: [{ scale: reduce ? 1 : v.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1.8] }) }],
        },
      ]}
    />
  );
}

/** Slow drifting float for decorative glows and orbs. */
export function Float({ children, style, distance = 18, duration = 5000 }: { children?: React.ReactNode; style?: StyleProp<ViewStyle>; distance?: number; duration?: number }) {
  const reduce = useReducedMotion();
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (reduce) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(v, { toValue: 1, duration, easing: Easing.inOut(Easing.sin), useNativeDriver: ND }),
        Animated.timing(v, { toValue: 0, duration, easing: Easing.inOut(Easing.sin), useNativeDriver: ND }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [reduce]);
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        style,
        {
          transform: [
            { translateY: v.interpolate({ inputRange: [0, 1], outputRange: [0, distance] }) },
            { translateX: v.interpolate({ inputRange: [0, 1], outputRange: [0, -distance / 2] }) },
            { scale: v.interpolate({ inputRange: [0, 1], outputRange: [1, 1.08] }) },
          ],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}

/** Marks overlay components (modals) so <Page> doesn't wrap them in an entrance animation. */
export function overlay<T>(c: T): T {
  (c as any).__overlay = true;
  return c;
}
export const isOverlay = (el: React.ReactElement) => !!(el.type as any)?.__overlay;
