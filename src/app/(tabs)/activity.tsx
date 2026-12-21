import { FireIcon } from 'phosphor-react-native';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View, type ScrollViewInstance } from 'react-native';

import { Text } from '@/components/shared/app-text';
import { Card } from '@/components/shared/card';
import { BrandHeader, Screen, SectionLabel } from '@/components/shared/screen';
import { Fonts, FontSizes, Palette, Radius, Spacing } from '@/constants/theme';
import { useScheme, useTheme } from '@/hooks/use-theme';
import { dateKey, generateActivity, levelFor } from '@/lib/mock-activity';
import { useGymStore } from '@/stores/gym-store';

const RANGES = [
  { months: 3, label: '3M' },
  { months: 6, label: '6M' },
  { months: 12, label: '12M' },
] as const;

const CELL = 13;
const GAP = 3;
const DAY_LABELS = ['Mon', '', 'Wed', '', 'Fri', '', ''];
const LABEL_W = 30;

const LEVEL_COLORS = {
  light: ['#EDEDF0', Palette.blue[20], Palette.blue[40], Palette.blue.base, Palette.blue[80]],
  dark: [Palette.neutral[60], Palette.blue[90], Palette.blue[70], Palette.blue[50], Palette.blue[30]],
} as const;

type Cell = { key: string; date: Date; minutes: number } | null;

function startOfWeek(d: Date) {
  const r = new Date(d);
  r.setHours(0, 0, 0, 0);
  r.setDate(r.getDate() - ((r.getDay() + 6) % 7)); // Monday
  return r;
}

function fmtLong(d: Date) {
  return d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

export default function ActivityScreen() {
  const theme = useTheme();
  const scheme = useScheme();
  const colors = LEVEL_COLORS[scheme];
  const today = useMemo(() => {
    const t = new Date();
    t.setHours(0, 0, 0, 0);
    return t;
  }, []);
  const history = useMemo(() => generateActivity(today), [today]);
  const visits = useGymStore((s) => s.visits);
  const [months, setMonths] = useState<3 | 6 | 12>(6);
  const [selected, setSelected] = useState<string | null>(null);
  const scrollRef = useRef<ScrollViewInstance>(null);

  // Merge check-ins made in this session on top of the placeholder history.
  const activity = useMemo(() => {
    const merged = { ...history };
    for (const iso of visits) {
      const k = dateKey(new Date(iso));
      merged[k] = Math.max(merged[k] ?? 0, 45);
    }
    return merged;
  }, [history, visits]);

  const { weeks, monthLabels, total, activeDays, longest, byMonth } = useMemo(() => {
    const from = new Date(today);
    from.setMonth(from.getMonth() - months);
    from.setDate(from.getDate() + 1);
    const start = startOfWeek(from);

    const weeks: Cell[][] = [];
    const labels: { index: number; text: string }[] = [];
    let cursor = new Date(start);
    let lastMonth = -1;
    let total = 0;
    let activeDays = 0;
    let streak = 0;
    let longest = 0;
    const monthMap = new Map<string, { label: string; visits: number; minutes: number }>();

    while (cursor <= today) {
      const col: Cell[] = [];
      for (let i = 0; i < 7; i++) {
        const d = new Date(cursor);
        d.setDate(cursor.getDate() + i);
        if (d > today) {
          col.push(null);
          streak = 0;
          continue;
        }
        const inRange = d >= from;
        const key = dateKey(d);
        const minutes = inRange ? activity[key] ?? 0 : 0;
        col.push(inRange ? { key, date: d, minutes } : null);
        if (!inRange) continue;
        if (minutes > 0) {
          total += 1;
          activeDays += 1;
          streak += 1;
          longest = Math.max(longest, streak);
        } else {
          streak = 0;
        }
        const mk = `${d.getFullYear()}-${d.getMonth()}`;
        const entry = monthMap.get(mk) ?? {
          label: d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }),
          visits: 0,
          minutes: 0,
        };
        if (minutes > 0) {
          entry.visits += 1;
          entry.minutes += minutes;
        }
        monthMap.set(mk, entry);
      }
      const firstReal = col.find(Boolean);
      if (firstReal && firstReal.date.getMonth() !== lastMonth) {
        lastMonth = firstReal.date.getMonth();
        labels.push({ index: weeks.length, text: firstReal.date.toLocaleDateString('en-GB', { month: 'short' }) });
      }
      weeks.push(col);
      cursor.setDate(cursor.getDate() + 7);
    }
    return {
      weeks,
      monthLabels: labels,
      total,
      activeDays,
      longest,
      byMonth: [...monthMap.values()].reverse(),
    };
  }, [activity, months, today]);

  useEffect(() => {
    const t = setTimeout(() => scrollRef.current?.scrollToEnd({ animated: false }), 0);
    return () => clearTimeout(t);
  }, [months]);

  const selectedCell = useMemo(() => {
    if (!selected) return null;
    for (const w of weeks) for (const c of w) if (c?.key === selected) return c;
    return null;
  }, [selected, weeks]);

  const maxVisits = Math.max(1, ...byMonth.map((m) => m.visits));

  return (
    <Screen>
      <BrandHeader />
      <Text variant="title" style={{ marginTop: Spacing.three + 4 }}>Your activity</Text>
      <Text variant="small" style={{ marginTop: Spacing.one, marginBottom: Spacing.four }}>
        Every workout, day by day
      </Text>

      <View style={styles.ranges}>
        {RANGES.map((r) => {
          const on = r.months === months;
          return (
            <Pressable
              key={r.label}
              onPress={() => {
                setMonths(r.months);
                setSelected(null);
              }}
              style={[styles.chip, { backgroundColor: on ? theme.primary : theme.card, borderColor: on ? theme.primary : theme.border }]}
            >
              <Text style={{ fontFamily: Fonts.bold, fontSize: FontSizes.size12, color: on ? theme.onPrimary : theme.textSecondary }}>
                {r.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.stats}>
        <Card style={styles.stat}>
          <Text variant="stat">{total}</Text>
          <Text variant="small">workouts</Text>
        </Card>
        <Card style={styles.stat}>
          <View style={styles.inline}>
            <Text variant="stat">{longest}</Text>
            <FireIcon size={18} color={theme.warning} weight="fill" />
          </View>
          <Text variant="small">longest streak</Text>
        </Card>
        <Card style={styles.stat}>
          <Text variant="stat">{Math.round(activeDays / Math.max(1, months * 4.35))}</Text>
          <Text variant="small">per week</Text>
        </Card>
      </View>

      <Card>
        <Text variant="strong" style={{ marginBottom: Spacing.three - 4 }}>
          {total} workouts in the last {months} months
        </Text>
        <View style={styles.gridWrap}>
          <View style={[styles.dayLabels, { paddingTop: FontSizes.size12 + GAP + 4 }]}>
            {DAY_LABELS.map((l, i) => (
              <Text key={i} variant="small" style={styles.dayLabel}>{l}</Text>
            ))}
          </View>
          <ScrollView ref={scrollRef} horizontal showsHorizontalScrollIndicator={false}>
            <View>
              <View style={{ height: FontSizes.size12 + 4, marginBottom: GAP }}>
                {monthLabels.map((m) => (
                  <Text key={m.index} variant="small" style={[styles.monthLabel, { left: m.index * (CELL + GAP) }]}>
                    {m.text}
                  </Text>
                ))}
              </View>
              <View style={{ flexDirection: 'row', gap: GAP }}>
                {weeks.map((col, wi) => (
                  <View key={wi} style={{ gap: GAP }}>
                    {col.map((c, di) =>
                      c ? (
                        <Pressable
                          key={c.key}
                          onPress={() => setSelected(c.key)}
                          style={[
                            styles.cell,
                            { backgroundColor: colors[levelFor(c.minutes)] },
                            selected === c.key && { borderWidth: 1.5, borderColor: theme.text },
                          ]}
                        />
                      ) : (
                        <View key={di} style={styles.cell} />
                      ),
                    )}
                  </View>
                ))}
              </View>
            </View>
          </ScrollView>
        </View>

        <View style={styles.footer}>
          <Text variant="small" style={{ flex: 1 }}>
            {selectedCell
              ? `${selectedCell.minutes > 0 ? `${selectedCell.minutes} min workout` : 'No workout'} · ${fmtLong(selectedCell.date)}`
              : 'Tap a square to see that day'}
          </Text>
          <View style={styles.legend}>
            <Text variant="small">Less</Text>
            {colors.map((c, i) => (
              <View key={i} style={[styles.legendCell, { backgroundColor: c }]} />
            ))}
            <Text variant="small">More</Text>
          </View>
        </View>
      </Card>

      <SectionLabel>MONTH BY MONTH</SectionLabel>
      <Card style={{ paddingVertical: Spacing.one }}>
        {byMonth.map((m, i) => (
          <View
            key={m.label}
            style={[styles.monthRow, i < byMonth.length - 1 && { borderBottomColor: theme.border, borderBottomWidth: StyleSheet.hairlineWidth }]}
          >
            <View style={styles.between}>
              <Text variant="strong">{m.label}</Text>
              <Text variant="small">
                {m.visits} {m.visits === 1 ? 'visit' : 'visits'} · {Math.round(m.minutes / 60)}h
              </Text>
            </View>
            <View style={[styles.bar, { backgroundColor: theme.border }]}>
              <View style={[styles.barFill, { width: `${(m.visits / maxVisits) * 100}%`, backgroundColor: theme.primary }]} />
            </View>
          </View>
        ))}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  ranges: { flexDirection: 'row', gap: Spacing.two, marginBottom: Spacing.two },
  chip: { paddingHorizontal: Spacing.three, paddingVertical: Spacing.two, borderRadius: Radius.pill, borderWidth: StyleSheet.hairlineWidth },
  stats: { flexDirection: 'row', gap: Spacing.two + 2 },
  stat: { flex: 1, paddingVertical: Spacing.three, paddingHorizontal: Spacing.three - 2 },
  inline: { flexDirection: 'row', alignItems: 'center', gap: Spacing.one },
  gridWrap: { flexDirection: 'row' },
  dayLabels: { width: LABEL_W, gap: GAP },
  dayLabel: { height: CELL, lineHeight: CELL, fontSize: FontSizes.size9 },
  monthLabel: { position: 'absolute', top: 0, fontSize: FontSizes.size10 },
  cell: { width: CELL, height: CELL, borderRadius: 3.5 },
  footer: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two, marginTop: Spacing.three },
  legend: { flexDirection: 'row', alignItems: 'center', gap: Spacing.one },
  legendCell: { width: 10, height: 10, borderRadius: 2.5 },
  monthRow: { paddingVertical: Spacing.three - 2, gap: Spacing.two },
  between: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  bar: { height: 6, borderRadius: 3, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 3 },
});
