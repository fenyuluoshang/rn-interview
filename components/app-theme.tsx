import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider as NavigationThemeProvider,
} from '@react-navigation/native';
import * as SystemUI from 'expo-system-ui';
import { createContext, use, useEffect, useMemo, useState, type PropsWithChildren } from 'react';
import { useColorScheme as useSystemColorScheme, type ColorSchemeName } from 'react-native';
import { colorScheme as nativeCssColorScheme } from 'react-native-css';

type ThemePreference = NonNullable<ColorSchemeName>;

type AppThemeContextValue = {
  colorScheme: ThemePreference;
  isDarkMode: boolean;
  setDarkMode: (value: boolean) => void;
};

const AppThemeContext = createContext<AppThemeContextValue | null>(null);

export function AppThemeProvider({ children }: PropsWithChildren) {
  const systemColorScheme = useSystemColorScheme();
  const [colorScheme, setColorScheme] = useState<ThemePreference>(systemColorScheme ?? 'light');
  const isWeb = process.env.EXPO_OS === 'web';

  useEffect(() => {
    setColorScheme(systemColorScheme ?? 'light');
  }, [systemColorScheme]);

  useEffect(() => {
    if (isWeb) {
      const isDarkMode = colorScheme === 'dark';
      const backgroundColor = isDarkMode ? '#020617' : '#ffffff';

      document.documentElement.classList.toggle('dark', isDarkMode);
      document.documentElement.style.backgroundColor = backgroundColor;
      document.documentElement.style.colorScheme = colorScheme;
      document.body.classList.toggle('dark', isDarkMode);
      document.body.style.backgroundColor = backgroundColor;
      document.body.style.colorScheme = colorScheme;
      return;
    }

    nativeCssColorScheme.set(colorScheme);
    SystemUI.setBackgroundColorAsync(colorScheme === 'dark' ? '#0f172a' : '#ffffff');
  }, [colorScheme, isWeb]);

  const value = useMemo<AppThemeContextValue>(
    () => ({
      colorScheme,
      isDarkMode: colorScheme === 'dark',
      setDarkMode: (isDarkMode) => {
        const nextColorScheme = isDarkMode ? 'dark' : 'light';

        if (!isWeb) {
          nativeCssColorScheme.set(nextColorScheme);
        }

        setColorScheme(nextColorScheme);
      },
    }),
    [colorScheme, isWeb]
  );

  return (
    <AppThemeContext value={value}>
      <NavigationThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        {children}
      </NavigationThemeProvider>
    </AppThemeContext>
  );
}

export function useAppTheme() {
  const value = use(AppThemeContext);

  if (!value) {
    throw new Error('useAppTheme must be used within AppThemeProvider');
  }

  return value;
}
