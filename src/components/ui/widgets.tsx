import React, { useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, gradients } from '@/theme';
import type { IconName } from '@/navigation/menu';
import { Button, DateField, Input, Row, Select } from './primitives';
import { CountUp, FadeIn, Pulse, isOverlay, webTransition } from './motion';
import { styles as s } from '@/styles/components/ui/widgets.styles';

/* ------------------------------ Page scaffolding ---------------------------- */

export function Page({ children }: { children: React.ReactNode }) {
  return (
    <ScrollView style={s.pageScroll} contentContainerStyle={s.pageContent}>
      {React.Children.toArray(children).map((c, i) =>
        React.isValidElement(c) && !isOverlay(c) ? (
          <FadeIn key={(c.key as string) ?? i} delay={Math.min(i, 8) * 70}>
            {c}
          </FadeIn>
        ) : (
          c
        ),
      )}
    </ScrollView>
  );
}

export function PageHeader({
  title,
  subtitle,
  actions,
  onBack,
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  onBack?: () => void;
}) {
  return (
    <View style={s.header}>
      {onBack && (
        <Pressable onPress={onBack} style={s.back} accessibilityLabel="Back">
          <Ionicons name="arrow-back" size={18} color={colors.text} />
        </Pressable>
      )}
      <View style={s.pageHeaderFill}>
        <Text style={s.title}>{title}</Text>
        {!!subtitle && <Text style={s.subtitle}>{subtitle}</Text>}
      </View>
      {actions && <Row wrap gap={10}>{actions}</Row>}
    </View>
  );
}

/** Search + date range + selects row used above nearly every table in the wireframes. */
export function FilterBar({
  search = true,
  dates = true,
  filters = [],
  right,
  placeholder = 'Search by name, id or mobile',
}: {
  search?: boolean;
  dates?: boolean;
  filters?: { label: string; options: string[] }[];
  right?: React.ReactNode;
  placeholder?: string;
}) {
  const [vals, setVals] = useState<Record<string, string>>({});
  return (
    <View style={s.filterBar}>
      {search && <Input icon="search" placeholder={placeholder} containerStyle={s.filterBarField} />}
      {dates && (
        <Row gap={8}>
          <Ionicons name="funnel-outline" size={16} color={colors.brand} />
          <DateField placeholder="From" />
          <DateField placeholder="To" />
        </Row>
      )}
      {filters.map((f) => (
        <Select key={f.label} compact placeholder={f.label} value={vals[f.label]} options={f.options} onChange={(v) => setVals((p) => ({ ...p, [f.label]: v }))} />
      ))}
      {right && <Row gap={8} style={s.filterBarRow}>{right}</Row>}
    </View>
  );
}

/* ---------------------------------- Stat card ------------------------------- */

export function StatCard({
  label,
  value,
  icon,
  hint,
  onPress,
  accent,
}: {
  label: string;
  value: string | number;
  icon?: IconName;
  hint?: string;
  onPress?: () => void;
  accent?: boolean;
}) {
  const body = (
    <>
      <Row gap={10}>
        {icon && (
          <View style={[s.statIcon, accent && s.statCardBlock]}>
            <Ionicons name={icon} size={18} color={accent ? '#fff' : colors.brand} />
          </View>
        )}
        <Text style={[s.statLabel, accent && s.statCardText]} numberOfLines={2}>
          {label}
        </Text>
      </Row>
      <CountUp value={value} style={[s.statValue, accent && s.statCardBlock2]} />
      {(hint || onPress) && (
        <Row gap={4}>
          {!!hint && <Text style={[s.statHint, accent && s.statCardText2]}>{hint}</Text>}
          {onPress && <Ionicons name="arrow-forward" size={13} color={accent ? '#fff' : colors.brand} style={s.filterBarRow} />}
        </Row>
      )}
    </>
  );
  return (
    <Pressable onPress={onPress} disabled={!onPress} style={({ hovered }: any) => [s.stat, webTransition, hovered && onPress && s.statHover]}>
      {accent ? (
        <LinearGradient colors={gradients.hero} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[s.statInner, s.statCardGradient]}>
          {body}
        </LinearGradient>
      ) : (
        <View style={s.statInner}>{body}</View>
      )}
    </Pressable>
  );
}

/* ---------------------------------- OTP input ------------------------------- */

export function OtpInput({ length = 6, onChange }: { length?: number; onChange?: (v: string) => void }) {
  const [vals, setVals] = useState<string[]>(Array(length).fill(''));
  const refs = useRef<(React.ComponentRef<typeof TextInput> | null)[]>([]);
  return (
    <Row gap={10} style={s.otpInputRow}>
      {vals.map((v, i) => (
        <TextInput
          key={i}
          ref={(r) => {
            refs.current[i] = r;
          }}
          value={v}
          maxLength={1}
          keyboardType="number-pad"
          onChangeText={(t) => {
            const next = [...vals];
            next[i] = t.replace(/\D/g, '');
            setVals(next);
            onChange?.(next.join(''));
            if (t && i < length - 1) refs.current[i + 1]?.focus();
          }}
          onKeyPress={(e) => {
            if (e.nativeEvent.key === 'Backspace' && !vals[i] && i > 0) refs.current[i - 1]?.focus();
          }}
          style={[s.otp, !!v && s.otpInputBlock]}
        />
      ))}
    </Row>
  );
}

/* ----------------------------------- Map ------------------------------------ */

export type MapPin = { x: number; y: number; kind: 'online' | 'offline' | 'onride' | 'demand' | 'pickup' | 'driver' | 'bike'; label?: string };

/**
 * Stylised map canvas (no API key needed). Swap for react-native-maps / Google Maps JS
 * when wiring real data — props are already in percentage coordinates.
 */
export function MapCanvas({ pins = [], route, height = 360, title }: { pins?: MapPin[]; route?: boolean; height?: number; title?: string }) {
  const { width } = useWindowDimensions();
  const pinStyle: Record<MapPin['kind'], { icon: IconName; color: string }> = {
    online: { icon: 'car-sport', color: '#22C55E' },
    offline: { icon: 'car-sport', color: '#9CA3AF' },
    onride: { icon: 'car-sport', color: colors.brand },
    demand: { icon: 'flame', color: '#F59E0B' },
    pickup: { icon: 'location', color: colors.brand },
    driver: { icon: 'person', color: '#fff' },
    bike: { icon: 'bicycle', color: '#fff' },
  };
  return (
    <View style={[s.map, { height }]}>
      <LinearGradient colors={colors.mapBg} style={StyleSheet.absoluteFill} />
      {Array.from({ length: 9 }, (_, i) => (
        <View key={`h${i}`} style={[s.road, s.mapCanvasBlock, { top: `${i * 12 + 4}%`, height: i % 3 === 0 ? 6 : 2 }]} />
      ))}
      {Array.from({ length: 12 }, (_, i) => (
        <View key={`v${i}`} style={[s.road, s.mapCanvasBlock2, { left: `${i * 9 + 3}%`, width: i % 4 === 0 ? 6 : 2 }]} />
      ))}
      <View style={[s.park, s.mapCanvasBlock3]} />
      <View style={[s.park, s.mapCanvasBlock4]} />
      {route && (
        <View style={[s.route, s.mapCanvasBlock5, { width: Math.max(160, width * 0.25) }]}>
          <LinearGradient colors={gradients.brand} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={StyleSheet.absoluteFill} />
        </View>
      )}
      {pins.map((p, i) => {
        const st = pinStyle[p.kind];
        const filled = p.kind === 'driver' || p.kind === 'bike';
        return (
          <View key={i} style={[s.pin, { left: `${p.x}%`, top: `${p.y}%` }]}>
            {p.kind === 'demand' && <Pulse color={colors.brand} size={70} style={s.mapCanvasBlock6} />}
            {(p.kind === 'driver' || p.kind === 'bike' || p.kind === 'onride') && <Pulse color={colors.brandBright} size={34} style={s.mapCanvasBlock7} duration={2000} />}
            <View style={[s.pinDot, filled && s.mapCanvasBlock8]}>
              <Ionicons name={st.icon} size={13} color={st.color} />
            </View>
            {!!p.label && <Text style={s.pinLabel}>{p.label}</Text>}
          </View>
        );
      })}
      {!!title && (
        <View style={s.mapTitle}>
          <Text style={s.mapCanvasLabel}>{title}</Text>
        </View>
      )}
      <Text style={s.mapCredit}>Map preview · connect Google Maps API</Text>
    </View>
  );
}

/* ---------------------------------- Stepper --------------------------------- */

export function Stepper({ steps, current }: { steps: string[]; current: number }) {
  return (
    <Row gap={0} style={s.stepperRow}>
      {steps.map((st, i) => (
        <React.Fragment key={st}>
          <View style={s.stepperBlock}>
            <View style={[s.stepDot, i <= current && s.stepperBlock2]}>
              {i < current ? <Ionicons name="checkmark" size={14} color="#fff" /> : <Text style={[s.stepperLabel, { color: i <= current ? '#fff' : colors.textMuted }]}>{i + 1}</Text>}
            </View>
            <Text style={[s.stepText, i === current && s.stepperText]}>{st}</Text>
          </View>
          {i < steps.length - 1 && <View style={[s.stepLine, i < current && s.stepperBlock3]} />}
        </React.Fragment>
      ))}
    </Row>
  );
}

/* ------------------------------ Uploads & docs ------------------------------ */

export function UploadBox({ label, uploaded, size = 92 }: { label?: string; uploaded?: boolean; size?: number }) {
  const [done, setDone] = useState(!!uploaded);
  return (
    <View style={s.uploadBoxBlock}>
      <Pressable onPress={() => setDone(true)} style={[s.upload, { width: size, height: size }, done && s.uploadBoxPressable]}>
        <Ionicons name={done ? 'checkmark-circle' : 'cloud-upload-outline'} size={26} color={done ? colors.success : colors.brand} />
        <Text style={s.uploadBoxMuted}>{done ? 'Uploaded' : 'Upload'}</Text>
      </Pressable>
      {!!label && <Text style={s.uploadBoxMuted2}>{label}</Text>}
    </View>
  );
}

export function DocTiles({ docs, onView }: { docs: { title: string; sides: string[]; expiry?: string }[]; onView?: (t: string) => void }) {
  return (
    <View style={s.docTilesRow}>
      {docs.map((d) => (
        <View key={d.title} style={s.doc}>
          <Text style={s.docTilesLabel}>{d.title}</Text>
          {!!d.expiry && <Text style={s.docTilesMuted}>Expiry: {d.expiry}</Text>}
          <Row gap={10} style={s.docTilesRow2}>
            {d.sides.map((side) => (
              <View key={side} style={s.uploadBoxBlock}>
                <View style={s.docThumb}>
                  <Ionicons name="document-text" size={26} color={colors.brand} />
                  <Ionicons name="checkmark-circle" size={14} color={colors.success} style={s.docTilesIcon} />
                </View>
                <Text style={s.docTilesMuted}>{side}</Text>
                <Button title="View" size="sm" variant="secondary" onPress={() => onView?.(`${d.title} · ${side}`)} />
              </View>
            ))}
          </Row>
        </View>
      ))}
    </View>
  );
}

export function Note({ children }: { children: React.ReactNode }) {
  return (
    <View style={s.note}>
      <Ionicons name="information-circle" size={16} color={colors.brandDeep} />
      <Text style={s.noteText}>{children}</Text>
    </View>
  );
}
