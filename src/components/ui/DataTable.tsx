import React, { useMemo, useState } from 'react';
import { Platform, Pressable, ScrollView, Share, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/theme';
import { FadeIn } from './motion';
import { styles as s } from '@/styles/components/ui/DataTable.styles';

export interface Column<T> {
  key: string;
  title: string;
  width?: number;
  align?: 'left' | 'center' | 'right';
  render?: (row: T, index: number) => React.ReactNode;
  /** Value used for export/sort when `render` returns a node. Defaults to row[key]. */
  value?: (row: T) => string | number;
  sortable?: boolean;
}

/** Turns table rows into CSV and downloads it (web) or opens the share sheet (native). Opens in Excel. */
export function exportCsv<T>(filename: string, columns: Column<T>[], rows: T[]) {
  const cols = columns.filter((c) => c.key !== 'actions' && c.key !== 'sr');
  const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const lines = [
    cols.map((c) => esc(c.title)).join(','),
    ...rows.map((r) => cols.map((c) => esc(c.value ? c.value(r) : (r as any)[c.key])).join(',')),
  ];
  const csv = lines.join('\n');
  if (Platform.OS === 'web' && typeof document !== 'undefined') {
    const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  } else {
    Share.share({ title: filename, message: csv });
  }
}

export function DataTable<T>({
  columns,
  data,
  pageSize = 8,
  serial = true,
  emptyText = 'No records found',
}: {
  columns: Column<T>[];
  data: T[];
  pageSize?: number;
  serial?: boolean;
  emptyText?: string;
}) {
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState<{ key: string; dir: 1 | -1 } | null>(null);
  const [width, setWidth] = useState(0);

  const sorted = useMemo(() => {
    if (!sort) return data;
    const col = columns.find((c) => c.key === sort.key);
    const get = (r: T) => (col?.value ? col.value(r) : (r as any)[sort.key]);
    return [...data].sort((a, b) => (get(a) > get(b) ? sort.dir : get(a) < get(b) ? -sort.dir : 0));
  }, [data, sort, columns]);

  const pages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const p = Math.min(page, pages - 1);
  const rows = sorted.slice(p * pageSize, p * pageSize + pageSize);
  const cols: Column<T>[] = serial ? [{ key: 'sr', title: 'Sr No', width: 64 }, ...columns] : columns;

  return (
    <View style={s.wrap} onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
      <ScrollView horizontal showsHorizontalScrollIndicator>
        <View style={{ minWidth: width || undefined }}>
          <View style={s.head}>
            {cols.map((c) => (
              <Pressable
                key={c.key}
                disabled={!c.sortable}
                onPress={() => setSort((cur) => ({ key: c.key, dir: cur?.key === c.key && cur.dir === 1 ? -1 : 1 }))}
                style={[s.cell, { width: c.width ?? 140 }, c.align === 'center' && s.dataTablePressable]}
              >
                <View style={s.dataTableRow}>
                  <Text style={s.headText} numberOfLines={2}>
                    {c.title}
                  </Text>
                  {c.sortable && (
                    <Ionicons
                      name={sort?.key === c.key ? (sort.dir === 1 ? 'arrow-up' : 'arrow-down') : 'swap-vertical'}
                      size={12}
                      color={sort?.key === c.key ? colors.brandBright : colors.textOnDarkMuted}
                    />
                  )}
                </View>
              </Pressable>
            ))}
            <View style={s.dataTableBlock} />
          </View>
          {rows.length === 0 && (
            <View style={s.dataTableBlock2}>
              <Ionicons name="file-tray-outline" size={28} color={colors.textSubtle} />
              <Text style={s.dataTableMuted}>{emptyText}</Text>
            </View>
          )}
          {rows.map((r, i) => (
            <FadeIn key={`${p}-${sort?.key ?? ''}-${sort?.dir ?? ''}-${i}`} delay={i * 35} offset={8} duration={300} style={[s.row, i % 2 === 1 && s.dataTableBlock3]}>
              {cols.map((c) => {
                const idx = p * pageSize + i;
                const content = c.key === 'sr' ? idx + 1 : c.render ? c.render(r, idx) : (r as any)[c.key];
                return (
                  <View
                    key={c.key}
                    style={[s.cell, { width: c.width ?? 140 }, c.align === 'center' && s.dataTablePressable, c.align === 'right' && s.dataTableBlock4]}
                  >
                    {typeof content === 'string' || typeof content === 'number' ? (
                      <Text style={s.cellText} numberOfLines={2}>
                        {content}
                      </Text>
                    ) : (
                      content
                    )}
                  </View>
                );
              })}
              <View style={s.dataTableBlock} />
            </FadeIn>
          ))}
        </View>
      </ScrollView>
      <View style={s.footer}>
        <Text style={s.footText}>
          Showing {sorted.length ? p * pageSize + 1 : 0}–{Math.min(sorted.length, (p + 1) * pageSize)} of {sorted.length}
        </Text>
        <View style={s.dataTableRow2}>
          <PageBtn label="First" onPress={() => setPage(0)} disabled={p === 0} />
          <PageBtn icon="chevron-back" onPress={() => setPage(p - 1)} disabled={p === 0} />
          {Array.from({ length: pages }, (_, n) => n)
            .filter((n) => Math.abs(n - p) < 3)
            .map((n) => (
              <PageBtn key={n} label={String(n + 1)} active={n === p} onPress={() => setPage(n)} />
            ))}
          <PageBtn icon="chevron-forward" onPress={() => setPage(p + 1)} disabled={p >= pages - 1} />
          <PageBtn label="Last" onPress={() => setPage(pages - 1)} disabled={p >= pages - 1} />
        </View>
      </View>
    </View>
  );
}

function PageBtn({ label, icon, onPress, disabled, active }: { label?: string; icon?: any; onPress: () => void; disabled?: boolean; active?: boolean }) {
  return (
    <Pressable onPress={onPress} disabled={disabled} style={[s.pageBtn, active && s.pageBtnPressable, disabled && s.pageBtnPressable2]}>
      {icon ? <Ionicons name={icon} size={14} color={colors.text} /> : <Text style={[s.pageText, active && s.pageBtnText]}>{label}</Text>}
    </Pressable>
  );
}

/** Small icon action used inside table cells (view, edit, delete, track…). */
export function CellAction({ icon, onPress, color = colors.brand, label }: { icon: any; onPress?: () => void; color?: string; label?: string }) {
  return (
    <Pressable onPress={onPress} accessibilityLabel={label} style={({ hovered }: any) => [s.cellAction, hovered && s.cellActionPressable]}>
      <Ionicons name={icon} size={16} color={color} />
      {!!label && <Text style={[s.cellActionLabel, { color }]}>{label}</Text>}
    </Pressable>
  );
}
