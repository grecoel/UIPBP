import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { SplashScreen, Stack, useRouter, useSegments, useRootNavigationState } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { useEffect } from 'react';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { storage } from './_storage/mmkv';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const segments = useSegments();
  const navigationState = useRootNavigationState();

  useEffect(() => {
    if (!navigationState?.key) {
      return;
    }

    const timeoutId = setTimeout(() => {
      const isLoggedIn = storage.getBoolean('user.isLoggedIn') ?? false;
      
      console.log('[Auth Guard] isLoggedIn:', isLoggedIn, 'segments:', segments);
      
      const inLoginPage = (segments.length as number) === 0;

      if (isLoggedIn && inLoginPage) {
        console.log('[Auth Guard] Redirecting logged-in user to mahasiswa');
        router.replace('/mahasiswa');
      } else if (!isLoggedIn && !inLoginPage) {
        console.log('[Auth Guard] Redirecting non-logged-in user to login');
        router.replace('/');
      }

      SplashScreen.hideAsync();
    }, 100);

    return () => clearTimeout(timeoutId);
  }, [segments, navigationState, router]);

  if (!navigationState?.key) {
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="mahasiswa" options={{ headerShown: false }} />
        <Stack.Screen name="manage-mahasiswa" options={{ headerShown: false }} />
        <Stack.Screen name="explore" options={{ headerShown: false }} />
      </Stack>
      <StatusBar style="light" />
    </ThemeProvider>
  );
}