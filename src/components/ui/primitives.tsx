import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  Modal,
  Pressable,
  ScrollView,
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, gradients, shadow } from '@/theme';
import type { IconName } from '@/navigation/menu';
import { FadeIn, ND, webTransition } from './motion';
import { styles } from '@/styles/components/ui/primitives.styles';
export { styles };

/* ---------------------------------- Button --------------------------------- */

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success' | 'dark';
type Size = 'sm' | 'md' | 'lg';

export function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  icon,
  loading,
  disabled,
  style,
  full,
}: {
  title: string;
  onPress?: () => void;
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  full?: boolean;
}) {
  const pad = size === 'sm' ? { h: 30, px: 12, fs: 12 } : size === 'lg' ? { h: 48, px: 24, fs: 15 } : { h: 38, px: 16, fs: 13 };
  const isGrad = variant === 'primary' || variant === 'danger' || variant === 'success';
  const grad = variant === 'danger' ? gradients.danger : variant === 'success' ? gradients.success : gradients.brand;
  const fg =
    variant === 'outline' ? colors.brand : variant === 'ghost' ? colors.text : variant === 'secondary' ? colors.brandDeep : '#fff';

  const inner = (
    <View style={[styles.btnInner, { height: pad.h, paddingHorizontal: pad.px }]}>
      {loading ? (
        <ActivityIndicator color={fg} size="small" />
      ) : (
        <>
          {icon && <Ionicons name={icon} size={pad.fs + 3} color={fg} />}
          <Text style={[styles.btnText, { color: fg, fontSize: pad.fs }]} numberOfLines={1}>
            {title}
          </Text>
        </>
      )}
    </View>
  );

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed, hovered }: any) => [
        styles.btn,
        webTransition,
        full && styles.buttonPressable,
        variant === 'secondary' && styles.buttonPressable2,
        variant === 'outline' && styles.buttonPressable3,
        variant === 'ghost' && { backgroundColor: hovered ? colors.brandTint : 'transparent' },
        variant === 'dark' && styles.buttonPressable4,
        variant === 'primary' && shadow.glow,
        (pressed || disabled) && { opacity: disabled ? 0.5 : 0.85 },
        pressed && !disabled && styles.buttonPressable5,
        hovered && isGrad && styles.buttonPressable6,
        style,
      ]}
    >
      {isGrad ? (
        <LinearGradient colors={grad} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.buttonGradient}>
          {inner}
        </LinearGradient>
      ) : (
        inner
      )}
    </Pressable>
  );
}

export function IconButton({
  icon,
  onPress,
  color = colors.textMuted,
  bg,
  size = 18,
  badge,
  label,
}: {
  icon: IconName;
  onPress?: () => void;
  color?: string;
  bg?: string;
  size?: number;
  badge?: number;
  label?: string;
}) {
  return (
    <Pressable
      accessibilityLabel={label}
      onPress={onPress}
      style={({ hovered }: any) => [
        styles.iconBtn,
        { backgroundColor: bg ?? (hovered ? colors.brandTint : 'transparent') },
      ]}
    >
      <Ionicons name={icon} size={size} color={color} />
      {!!badge && (
        <View style={styles.badgeDot}>
          <Text style={styles.badgeDotText}>{badge > 99 ? '99+' : badge}</Text>
        </View>
      )}
    </Pressable>
  );
}

/* ----------------------------------- Card ---------------------------------- */

export function Card({
  children,
  style,
  padded = true,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  padded?: boolean;
}) {
  return <View style={[styles.card, padded && styles.cardBlock, style]}>{children}</View>;
}

export function SectionTitle({ title, right, subtitle }: { title: string; subtitle?: string; right?: React.ReactNode }) {
  return (
    <View style={styles.sectionTitle}>
      <View style={styles.sectionTitleFill}>
        <Text style={styles.sectionTitleText}>{title}</Text>
        {!!subtitle && <Text style={styles.muted}>{subtitle}</Text>}
      </View>
      {right}
    </View>
  );
}

/* ---------------------------------- Inputs --------------------------------- */

export function Input({
  label,
  icon,
  secure,
  style,
  containerStyle,
  right,
  ...rest
}: TextInputProps & {
  label?: string;
  icon?: IconName;
  secure?: boolean;
  right?: React.ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
}) {
  const [hidden, setHidden] = useState(!!secure);
  const [focus, setFocus] = useState(false);
  return (
    <View style={[styles.inputBlock, containerStyle]}>
      {!!label && <Text style={styles.label}>{label}</Text>}
      <View
        style={[
          styles.inputWrap,
          rest.multiline && [styles.inputBlock2, { height: undefined }],
          focus && styles.inputFocus,
        ]}
      >
        {icon && <Ionicons name={icon} size={17} color={focus ? colors.brand : colors.textSubtle} />}
        <TextInput
          placeholderTextColor={colors.textSubtle}
          secureTextEntry={hidden}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          style={[styles.input, rest.multiline && styles.inputBlock3, style]}
          {...rest}
        />
        {secure && (
          <Pressable onPress={() => setHidden((h) => !h)} hitSlop={8}>
            <Ionicons name={hidden ? 'eye-outline' : 'eye-off-outline'} size={18} color={colors.textMuted} />
          </Pressable>
        )}
        {right}
      </View>
    </View>
  );
}

export function DateField({ label, value, placeholder = 'dd/mm/yyyy', time }: { label?: string; value?: string; placeholder?: string; time?: boolean }) {
  return (
    <Input
      label={label}
      defaultValue={value}
      placeholder={time ? 'hh:mm' : placeholder}
      right={<Ionicons name={time ? 'time-outline' : 'calendar-outline'} size={17} color={colors.brand} />}
      containerStyle={styles.dateField}
    />
  );
}

/** Lightweight dropdown that opens a list in a modal (works the same on web, iOS and Android). */
export function Select({
  label,
  value,
  options,
  onChange,
  placeholder = 'Select',
  compact,
  multi,
  values,
  onChangeMulti,
}: {
  label?: string;
  value?: string;
  options: string[];
  onChange?: (v: string) => void;
  placeholder?: string;
  compact?: boolean;
  multi?: boolean;
  values?: string[];
  onChangeMulti?: (v: string[]) => void;
}) {
  const [open, setOpen] = useState(false);
  const display = multi ? (values?.length ? values.join(', ') : placeholder) : value ?? placeholder;
  return (
    <View style={[styles.inputBlock, { minWidth: compact ? 120 : 160 }]}>
      {!!label && <Text style={styles.label}>{label}</Text>}
      <Pressable onPress={() => setOpen(true)} style={[styles.inputWrap, compact && styles.selectPressable]}>
        <Text style={[styles.input, { color: value || values?.length ? colors.text : colors.textSubtle }]} numberOfLines={1}>
          {display}
        </Text>
        <Ionicons name="chevron-down" size={16} color={colors.textMuted} />
      </Pressable>
      <Modal transparent visible={open} animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.selectOverlay} onPress={() => setOpen(false)}>
          <Pressable style={styles.selectSheet}>
            <Text style={[styles.sectionTitleText, styles.selectText]}>{label ?? placeholder}</Text>
            <ScrollView style={styles.selectScroll}>
              {options.map((o) => {
                const selected = multi ? values?.includes(o) : value === o;
                return (
                  <Pressable
                    key={o}
                    onPress={() => {
                      if (multi) {
                        const next = selected ? (values ?? []).filter((x) => x !== o) : [...(values ?? []), o];
                        onChangeMulti?.(next);
                      } else {
                        onChange?.(o);
                        setOpen(false);
                      }
                    }}
                    style={({ hovered }: any) => [styles.selectRow, (hovered || selected) && styles.selectPressable2]}
                  >
                    <Text style={[styles.sectionTitleFill, { color: selected ? colors.brand : colors.text, fontWeight: selected ? '600' : '400' }]}>{o}</Text>
                    {selected && <Ionicons name="checkmark" size={18} color={colors.brand} />}
                  </Pressable>
                );
              })}
            </ScrollView>
            {multi && <Button title="Done" onPress={() => setOpen(false)} style={styles.selectButton} />}
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

/* ------------------------------ Toggles & picks ---------------------------- */

export function Toggle({ value, onChange, label }: { value: boolean; onChange?: (v: boolean) => void; label?: string }) {
  const v = useRef(new Animated.Value(value ? 1 : 0)).current;
  useEffect(() => {
    Animated.spring(v, { toValue: value ? 1 : 0, friction: 7, tension: 120, useNativeDriver: ND }).start();
  }, [value]);
  return (
    <Pressable onPress={() => onChange?.(!value)} style={styles.toggleRow} accessibilityRole="switch" accessibilityState={{ checked: value }}>
      {!!label && <Text style={styles.toggleLabel}>{label}</Text>}
      <View style={styles.track}>
        <Animated.View style={[StyleSheet.absoluteFill, { opacity: v }]}>
          <LinearGradient colors={gradients.brand} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={StyleSheet.absoluteFill} />
        </Animated.View>
        <Animated.View style={[styles.thumb, { transform: [{ translateX: v.interpolate({ inputRange: [0, 1], outputRange: [0, 18] }) }] }]} />
      </View>
    </Pressable>
  );
}

export function Checkbox({ checked, onChange, label }: { checked: boolean; onChange?: (v: boolean) => void; label?: string }) {
  return (
    <Pressable onPress={() => onChange?.(!checked)} style={styles.toggleRow}>
      <View style={[styles.check, checked && styles.checkboxBlock]}>
        {checked && <Ionicons name="checkmark" size={13} color="#fff" />}
      </View>
      {!!label && <Text style={styles.toggleLabel}>{label}</Text>}
    </Pressable>
  );
}

export function RadioGroup({ options, value, onChange }: { options: string[]; value?: string; onChange: (v: string) => void }) {
  return (
    <View style={styles.radioGroupBlock}>
      {options.map((o) => (
        <Pressable key={o} onPress={() => onChange(o)} style={styles.toggleRow}>
          <View style={[styles.radio, value === o && styles.radioGroupBlock2]}>
            {value === o && <View style={styles.radioDot} />}
          </View>
          <Text style={styles.toggleLabel}>{o}</Text>
        </Pressable>
      ))}
    </View>
  );
}

/* --------------------------------- Display --------------------------------- */

type Tone = 'brand' | 'success' | 'danger' | 'warning' | 'info' | 'neutral' | 'dark';
const TONES: Record<Tone, [string, string]> = {
  brand: [colors.brandSoft, colors.brandDeep],
  success: [colors.successSoft, colors.success],
  danger: [colors.dangerSoft, colors.danger],
  warning: [colors.warningSoft, colors.warning],
  info: [colors.infoSoft, colors.info],
  neutral: [colors.neutralChip, colors.textMuted],
  dark: [colors.ink, '#fff'],
};

export function Badge({ label, tone = 'neutral', icon }: { label: string; tone?: Tone; icon?: IconName }) {
  const [bg, fg] = TONES[tone];
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      {icon && <Ionicons name={icon} size={11} color={fg} />}
      <Text style={[styles.badgeText, { color: fg }]} numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

const STATUS_TONE: Record<string, Tone> = {
  active: 'success', completed: 'success', resolved: 'success', delivered: 'success', confirmed: 'success', approved: 'success',
  'profile verified': 'success', credit: 'success', online: 'success', idle: 'success',
  pending: 'warning', 'in progress': 'warning', 'on the way': 'info', accepted: 'info', arrived: 'info', started: 'brand',
  'on its way': 'info', 'picked up': 'brand', 'on ride': 'brand', open: 'danger',
  cancelled: 'danger', rejected: 'danger', deleted: 'danger', blocked: 'danger', expired: 'danger', debit: 'danger',
  'driver not assigned': 'danger', 'logged out': 'neutral', offline: 'neutral',
};

export function StatusPill({ status }: { status: string }) {
  return <Badge label={status} tone={STATUS_TONE[status.toLowerCase()] ?? 'neutral'} />;
}

export function Stars({ value, size = 14 }: { value: number; size?: number }) {
  return (
    <View style={styles.starsRow}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Ionicons
          key={n}
          name={value >= n ? 'star' : value >= n - 0.5 ? 'star-half' : 'star-outline'}
          size={size}
          color="#F5A524"
        />
      ))}
    </View>
  );
}

export function Avatar({ name, size = 36 }: { name: string; size?: number }) {
  const initials = name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
  return (
    <LinearGradient colors={gradients.brand} style={[styles.avatarGradient, { width: size, height: size, borderRadius: size / 2 }]}>
      <Text style={[styles.avatarLabel, { fontSize: size * 0.36 }]}>{initials}</Text>
    </LinearGradient>
  );
}

export function KeyValue({ rows, columns = 1 }: { rows: [string, React.ReactNode][]; columns?: 1 | 2 }) {
  return (
    <View style={styles.keyValueRow}>
      {rows.map(([k, v]) => (
        <View key={k} style={[styles.kvRow, { width: columns === 2 ? '50%' : '100%' }]}>
          <Text style={styles.kvKey}>{k}</Text>
          {typeof v === 'string' || typeof v === 'number' ? <Text style={styles.kvVal}>{v}</Text> : <View style={styles.keyValueFill}>{v}</View>}
        </View>
      ))}
    </View>
  );
}

export function Row({ children, gap = 12, wrap, style }: { children: React.ReactNode; gap?: number; wrap?: boolean; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.row, { gap }, wrap && styles.rowBlock, style]}>{children}</View>;
}

export function Grid({ children, min = 260, gap = 16 }: { children: React.ReactNode; min?: number; gap?: number }) {
  return (
    <View style={[styles.keyValueRow, { gap }]}>
      {React.Children.map(children, (c, i) =>
        c ? (
          <FadeIn delay={i * 60} from="scale" style={[styles.gridBlock, { flexBasis: min, minWidth: Math.min(min, 280) }]}>
            {c}
          </FadeIn>
        ) : null,
      )}
    </View>
  );
}
