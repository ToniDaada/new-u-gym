import { FireIcon } from 'phosphor-react-native';
import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/shared/app-text';
import { Card } from '@/components/shared/card';
import { BrandHeader, Screen } from '@/components/shared/screen';
import { useTheme } from '@/hooks/use-theme';
import { useSettingsStore } from '@/stores/settings-store';

const WEEK = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const VISITED = new Set([3, 11, 17]); // TODO: derive from visit history
const DAYS_IN_VIEW = 21;

export default function ActivityScreen() {
  const theme = useTheme();
  const goal = useSettingsStore((s) => s.weeklyGoal);
  const visits = 3;

  return (
    <Screen>
      <BrandHeader />
      <Text variant="title" style={{ marginTop: 20, marginBottom: 5 }}>Your activity</Text>
      <Text variant="small" style={{ fontSize: 13, marginBottom: 24 }}>Build a steady routine</Text>

      <Card>
        <Text variant="label">WEEKLY VISIT GOAL</Text>
        <Text style={{ fontSize: 22, fontWeight: '800', marginVertical: 8 }}>
          {visits} of {goal} visits
        </Text>
        <View style={styles.streak}>
          <FireIcon size={14} color={theme.warning} weight="fill" />
          <Text variant="small" style={{ fontWeight: '700' }}>2 week streak</Text>
        </View>
        <View style={[styles.track, { backgroundColor: theme.border }]}>
          <View
            style={{
              height: '100%', borderRadius: 9, backgroundColor: theme.primary,
              width: `${Math.min(100, (visits / goal) * 100)}%`,
            }}
          />
        </View>
      </Card>

      <Text style={{ fontSize: 18, fontWeight: '800', marginTop: 8 }}>December 2026</Text>
      <Card>
        <View style={styles.grid}>
          {WEEK.map((d, i) => (
            <Text key={`h${i}`} variant="small" style={styles.cell}>{d}</Text>
          ))}
          {Array.from({ length: DAYS_IN_VIEW }, (_, i) => i + 1).map((day) => {
            const visited = VISITED.has(day);
            return (
              <View
                key={day}
                style={[styles.cell, styles.day, visited && { backgroundColor: theme.primarySoft }]}
              >
                <Text
                  variant="small"
                  color={visited ? 'primary' : 'textSecondary'}
                  style={visited && { fontWeight: '800' }}
                >
                  {day}
                </Text>
              </View>
            );
          })}
        </View>
      </Card>

      <Card>
        <Text>12 visits this month · 46 total visits</Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  streak: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  track: { height: 7, borderRadius: 9, marginTop: 12, overflow: 'hidden' },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  cell: { width: `${100 / 7}%`, textAlign: 'center', paddingVertical: 4 },
  day: { alignItems: 'center', justifyContent: 'center', aspectRatio: 1, borderRadius: 999 },
});
