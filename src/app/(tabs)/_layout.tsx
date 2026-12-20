import { Tabs } from 'expo-router';
import {
  ClockCounterClockwiseIcon,
  CreditCardIcon,
  HouseIcon,
  UserIcon,
} from 'phosphor-react-native';

import { FontSizes, TabBarHeight } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function TabsLayout() {
  const theme = useTheme();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.textSecondary,
        tabBarLabelStyle: { fontSize: FontSizes.size10, fontWeight: '700' },
        tabBarStyle: {
          backgroundColor: theme.card,
          borderTopColor: theme.border,
          height: TabBarHeight + 14,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => (
            <HouseIcon size={22} color={focused ? theme.primary : theme.textSecondary} weight={focused ? 'fill' : 'regular'} />
          ),
        }}
      />
      <Tabs.Screen
        name="activity"
        options={{
          title: 'Activity',
          tabBarIcon: ({ focused }) => (
            <ClockCounterClockwiseIcon size={22} color={focused ? theme.primary : theme.textSecondary} weight={focused ? 'fill' : 'regular'} />
          ),
        }}
      />
      <Tabs.Screen
        name="plan"
        options={{
          title: 'Plan',
          tabBarIcon: ({ focused }) => (
            <CreditCardIcon size={22} color={focused ? theme.primary : theme.textSecondary} weight={focused ? 'fill' : 'regular'} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => (
            <UserIcon size={22} color={focused ? theme.primary : theme.textSecondary} weight={focused ? 'fill' : 'regular'} />
          ),
        }}
      />
    </Tabs>
  );
}
