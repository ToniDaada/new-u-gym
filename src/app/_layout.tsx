import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { Colors } from '@/constants/theme';
import { useScheme } from '@/hooks/use-theme';
import { useAuthStore } from '@/stores/auth-store';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [queryClient] = useState(() => new QueryClient());
  const scheme = useScheme();
  const user = useAuthStore((s) => s.user);
  const hydrated = useAuthStore((s) => s.hasHydrated);
  const [loaded, error] = useFonts({
    'Nugros-Regular': require('../../assets/fonts/Nugros-Regular.ttf'),
    'Nugros-Medium': require('../../assets/fonts/Nugros-Medium.ttf'),
    'Nugros-SemiBold': require('../../assets/fonts/Nugros-SemiBold.ttf'),
    'Nugros-Bold': require('../../assets/fonts/Nugros-Bold.ttf'),
    'Nugros-ExtraBold': require('../../assets/fonts/Nugros-ExtraBold.ttf'),
    'Nugros-Black': require('../../assets/fonts/Nugros-Black.ttf'),
  });

  useEffect(() => {
    if ((loaded || error) && hydrated) SplashScreen.hideAsync();
  }, [loaded, error, hydrated]);

  if ((!loaded && !error) || !hydrated) return null;

  return (
    <QueryClientProvider client={queryClient}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <SafeAreaProvider>
          <BottomSheetModalProvider>
            <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
            <Stack
              screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: Colors[scheme].background },
              }}
            >
              <Stack.Protected guard={!!user}>
                <Stack.Screen name="(tabs)" />
                <Stack.Screen name="check-in" options={{ presentation: 'modal' }} />
                <Stack.Screen name="check-in-scan" options={{ presentation: 'fullScreenModal' }} />
                <Stack.Screen name="check-in-success" options={{ gestureEnabled: false }} />
                <Stack.Screen name="notifications" />
              </Stack.Protected>
              <Stack.Protected guard={!user}>
                <Stack.Screen name="(auth)" />
              </Stack.Protected>
            </Stack>
          </BottomSheetModalProvider>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </QueryClientProvider>
  );
}
