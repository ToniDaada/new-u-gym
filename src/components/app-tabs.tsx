import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { TabList, Tabs, TabSlot, TabTrigger, type TabTriggerSlotProps } from 'expo-router/ui';
import {
  CalendarCheckIcon,
  CreditCardIcon,
  HouseIcon,
  UserIcon,
  type Icon as PhosphorIcon,
} from 'phosphor-react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from '@/components/shared/app-text';
import { FloatingTabBarHeight, Fonts, FontSizes, Spacing } from '@/constants/theme';
import { useScheme, useTheme } from '@/hooks/use-theme';

const TAB_ITEMS: { name: string; href: '/' | '/activity' | '/plan' | '/profile'; label: string; icon: PhosphorIcon }[] = [
  { name: 'index', href: '/', label: 'Home', icon: HouseIcon },
  { name: 'activity', href: '/activity', label: 'Activity', icon: CalendarCheckIcon },
  { name: 'plan', href: '/plan', label: 'Plan', icon: CreditCardIcon },
  { name: 'profile', href: '/profile', label: 'Profile', icon: UserIcon },
];

/** Floating pill tab bar over a blurred backdrop, as in the Qart app. */
export default function AppTabs() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const scheme = useScheme();
  const bottom = Math.max(insets.bottom, Spacing.three);

  return (
    <View style={styles.container}>
      <Tabs>
        <TabSlot style={styles.slot} />
        <BlurView
          pointerEvents="none"
          tint="default"
          intensity={20}
          experimentalBlurMethod="dimezisBlurView"
          style={[styles.backdrop, { height: FloatingTabBarHeight + bottom }]}
        >
          <LinearGradient
            colors={
              scheme === 'dark'
                ? ['rgba(7, 7, 7, 0.6)', 'rgba(7, 7, 7, 0)']
                : ['rgba(255, 255, 255, 0.2)', 'rgba(255, 255, 255, 0)']
            }
            locations={[0, 0.8404]}
            start={{ x: 0.5, y: 1 }}
            end={{ x: 0.5, y: 0 }}
            style={StyleSheet.absoluteFill}
          />
        </BlurView>
        <TabList
          style={StyleSheet.flatten([
            styles.tabBar,
            { backgroundColor: theme.card, borderColor: theme.border, bottom },
          ])}
        >
          {TAB_ITEMS.map((tab) => (
            <TabTrigger key={tab.name} name={tab.name} href={tab.href} asChild>
              <TabButton label={tab.label} icon={tab.icon} />
            </TabTrigger>
          ))}
        </TabList>
      </Tabs>
    </View>
  );
}

type TabButtonProps = TabTriggerSlotProps & { label: string; icon: PhosphorIcon };

function TabButton({ label, icon: Icon, isFocused, ...props }: TabButtonProps) {
  const theme = useTheme();
  const color = isFocused ? theme.primary : theme.textSecondary;
  return (
    <Pressable
      {...(props as Omit<typeof props, 'ref'>)}
      onPress={(event) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        props.onPress?.(event);
      }}
      style={({ pressed }) => StyleSheet.flatten([styles.tabButton, pressed && styles.pressed])}
    >
      <View style={[styles.tabContent, isFocused && { backgroundColor: theme.cardSelected }]}>
        <Icon size={24} color={color} weight="fill" />
        <Text style={{ fontFamily: Fonts.medium, fontSize: FontSizes.size12, lineHeight: 16, letterSpacing: -0.6, color }}>
          {label}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  slot: { flex: 1 },
  backdrop: { position: 'absolute', right: 0, bottom: 0, left: 0 },
  tabBar: {
    position: 'absolute',
    left: Spacing.three,
    right: Spacing.three,
    flexDirection: 'row',
    alignItems: 'center',
    height: FloatingTabBarHeight,
    padding: Spacing.two,
    borderRadius: FloatingTabBarHeight / 2,
    borderCurve: 'continuous',
    borderWidth: StyleSheet.hairlineWidth,
    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.14)',
  },
  tabButton: { flex: 1, alignItems: 'center', justifyContent: 'center', height: '100%' },
  tabContent: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.half,
    borderRadius: 999,
    borderCurve: 'continuous',
    overflow: 'hidden',
  },
  pressed: { opacity: 0.7 },
});
