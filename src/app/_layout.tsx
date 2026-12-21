import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AnimatedSplash } from '@/components/animated-splash';
import { Colors } from '@/constants/theme';
import { useScheme } from '@/hooks/use-theme';
import { useAuthStore } from '@/stores/auth-store';

SplashScreen.preventAutoHideAsync();

const RELOCK_AFTER_MS = 30_000;

export default function RootLayout() {
  const [queryClient] = useState(() => new QueryClient());
  const scheme = useScheme();
  const user = useAuthStore((s) => s.user);
  const hydrated = useAuthStore((s) => s.hasHydrated);
  const locked = useAuthStore((s) => s.locked);
  const lock = useAuthStore((s) => s.lock);
  const backgroundedAt = useRef<number | null>(null);
  const [loaded, error] = useFonts({
    'Nugros-Regular': require('../../assets/fonts/Nugros-Regular.ttf'),
    'Nugros-Medium': require('../../assets/fonts/Nugros-Medium.ttf'),
    'Nugros-SemiBold': require('../../assets/fonts/Nugros-SemiBold.ttf'),
    'Nugros-Bold': require('../../assets/fonts/Nugros-Bold.ttf'),
    'Nugros-ExtraBold': require('../../assets/fonts/Nugros-ExtraBold.ttf'),
    'Nugros-Black': require('../../assets/fonts/Nugros-Black.ttf'),
  });

  // Re-lock after the app has been in the background for a while.
  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'background') backgroundedAt.current = Date.now();
      if (state === 'active' && backgroundedAt.current) {
        if (Date.now() - backgroundedAt.current > RELOCK_AFTER_MS) lock();
        backgroundedAt.current = null;
      }
    });
    return () => sub.remove();
  }, [lock]);

  const appReady = (loaded || !!error) && hydrated;

  return (
    <QueryClientProvider client={queryClient}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <SafeAreaProvider>
          <BottomSheetModalProvider>
            <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
            {appReady ? (
            <Stack
              screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: Colors[scheme].background },
              }}
            >
              <Stack.Protected guard={!!user && !locked}>
                <Stack.Screen name="(tabs)" />
                <Stack.Screen name="check-in" options={{ presentation: 'modal' }} />
                <Stack.Screen name="check-in-scan" options={{ presentation: 'fullScreenModal' }} />
                <Stack.Screen name="check-in-success" options={{ gestureEnabled: false }} />
                <Stack.Screen name="notifications" />
              </Stack.Protected>
              <Stack.Protected guard={!!user && locked}>
                <Stack.Screen name="lock" options={{ animation: 'fade' }} />
              </Stack.Protected>
              <Stack.Protected guard={!user}>
                <Stack.Screen name="(auth)" />
              </Stack.Protected>
            </Stack>
            ) : null}
            <AnimatedSplash ready={appReady} />
          </BottomSheetModalProvider>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </QueryClientProvider>
  );
}
