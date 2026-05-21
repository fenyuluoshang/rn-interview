import { Stack } from 'expo-router';
import { StatusBar, setStatusBarStyle } from 'expo-status-bar';
import { useEffect } from 'react';
import 'react-native-reanimated';
import { SafeAreaProvider, initialWindowMetrics } from 'react-native-safe-area-context';

import '../global.css';
import { AppThemeProvider, useAppTheme } from '@/components/app-theme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <AppThemeProvider>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="chat/[id]" options={{ headerShown: false }} />
          <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
        </Stack>
        <ThemedStatusBar />
      </AppThemeProvider>
    </SafeAreaProvider>
  );
}

function ThemedStatusBar() {
  const { isDarkMode } = useAppTheme();
  const style = isDarkMode ? 'light' : 'dark';

  useEffect(() => {
    setStatusBarStyle(style, true);
  }, [style]);

  return <StatusBar animated style={style} />;
}
