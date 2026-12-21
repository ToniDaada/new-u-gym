import { Image } from 'expo-image';
import * as SplashScreen from 'expo-splash-screen';
import { useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { Fonts, FontSizes, Palette } from '@/constants/theme';

const MIN_VISIBLE_MS = 1600;
const FADE_OUT_MS = 380;
const LOGO_SIZE = 200; // must match `imageWidth` of the expo-splash-screen plugin

/**
 * Brand overlay shown above the app while fonts and the session load. It is
 * pixel-matched to the native splash (same colour, same 200pt logo), so the
 * hand-off is seamless, then the logo pulses, the wordmark fades in and the
 * whole overlay fades out once `ready` is true.
 */
export function AnimatedSplash({ ready }: { ready: boolean }) {
  const [visible, setVisible] = useState(true);
  const [minElapsed, setMinElapsed] = useState(false);
  const started = useRef(false);

  const logoScale = useSharedValue(1);
  const wordOpacity = useSharedValue(0);
  const wordShift = useSharedValue(14);
  const overlayOpacity = useSharedValue(1);

  const onLayout = useCallback(() => {
    if (started.current) return;
    started.current = true;
    SplashScreen.hideAsync().catch(() => {});
    logoScale.set(withSequence(
      withTiming(1.1, { duration: 520, easing: Easing.out(Easing.cubic) }),
      withTiming(1, { duration: 420, easing: Easing.inOut(Easing.cubic) }),
    ));
    wordOpacity.set(withDelay(300, withTiming(1, { duration: 520 })));
    wordShift.set(withDelay(300, withTiming(0, { duration: 520, easing: Easing.out(Easing.cubic) })));
    setTimeout(() => setMinElapsed(true), MIN_VISIBLE_MS);
  }, [logoScale, wordOpacity, wordShift]);

  useEffect(() => {
    if (!ready || !minElapsed) return;
    overlayOpacity.set(withTiming(0, { duration: FADE_OUT_MS }));
    const t = setTimeout(() => setVisible(false), FADE_OUT_MS + 40);
    return () => clearTimeout(t);
  }, [ready, minElapsed, overlayOpacity]);

  const overlayStyle = useAnimatedStyle(() => ({ opacity: overlayOpacity.get() }));
  const logoStyle = useAnimatedStyle(() => ({ transform: [{ scale: logoScale.get() }] }));
  const wordStyle = useAnimatedStyle(() => ({
    opacity: wordOpacity.get(),
    transform: [{ translateY: wordShift.get() }],
  }));

  if (!visible) return null;

  return (
    <Animated.View
      style={[styles.overlay, overlayStyle]}
      onLayout={onLayout}
      pointerEvents={ready && minElapsed ? 'none' : 'auto'}
    >
      <View style={styles.center}>
        <Animated.View style={logoStyle}>
          <Image
            source={require('../../assets/images/splash-icon.png')}
            style={{ width: LOGO_SIZE, height: LOGO_SIZE }}
            contentFit="contain"
          />
        </Animated.View>
      </View>
      <Animated.View style={[styles.wordmark, wordStyle]}>
        <Animated.Text style={styles.brand}>A NEW U</Animated.Text>
        <Animated.Text style={styles.tagline}>GYM &amp; SPA</Animated.Text>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: Palette.blue.base,
    zIndex: 100,
  },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  wordmark: { position: 'absolute', left: 0, right: 0, bottom: '16%', alignItems: 'center', gap: 6 },
  brand: { color: '#FFFFFF', fontFamily: Fonts.extrabold, fontSize: FontSizes.size22, letterSpacing: 6 },
  tagline: { color: 'rgba(255,255,255,0.7)', fontFamily: Fonts.semibold, fontSize: FontSizes.size11, letterSpacing: 3.5 },
});
