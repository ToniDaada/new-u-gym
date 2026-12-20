import { Text } from '@/components/shared/app-text';
import { occupancyLevel } from '@/lib/mock-member';

const LABEL = { quiet: 'QUIET RIGHT NOW', moderate: 'MODERATELY BUSY', busy: 'BUSY RIGHT NOW' } as const;

export function OccupancyBadge({ count }: { count: number }) {
  const level = occupancyLevel(count);
  return (
    <Text
      variant="label"
      color={level === 'quiet' ? 'success' : level === 'moderate' ? 'warning' : 'error'}
      style={{ marginTop: 8, letterSpacing: 0.6 }}
    >
      ● {LABEL[level]}
    </Text>
  );
}
