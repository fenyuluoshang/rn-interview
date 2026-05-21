import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Tabs } from 'expo-router';
import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppTheme } from '@/components/app-theme';
import { Pressable, Text, View } from '@/tw';

const activeTint = '#2563eb';
const inactiveTint = '#6b7280';

function tabIconName(routeName: string) {
  return routeName === 'profile' ? 'person-outline' : 'chat-bubble-outline';
}

function ChatTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { isDarkMode } = useAppTheme();
  const isDesktop = width >= 1024;

  if (isDesktop) {
    return (
      <View
        className="absolute bottom-0 left-0 top-0 z-20 w-16 items-center gap-6 border-r border-gray-800 bg-gray-900"
        style={{
          paddingTop: Math.max(insets.top, 0) + 24,
          paddingBottom: Math.max(insets.bottom, 0) + 24,
        }}>
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;

          return (
            <Pressable
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              onPress={() => {
                const event = navigation.emit({
                  type: 'tabPress',
                  target: route.key,
                  canPreventDefault: true,
                });

                if (!isFocused && !event.defaultPrevented) {
                  navigation.navigate(route.name, route.params);
                }
              }}
              className={`h-12 w-12 items-center justify-center rounded-lg ${
                isFocused ? 'bg-blue-500' : 'bg-transparent active:bg-gray-800'
              }`}>
              <MaterialIcons
                name={tabIconName(route.name)}
                size={25}
                color={isFocused ? '#ffffff' : '#9ca3af'}
              />
            </Pressable>
          );
        })}
      </View>
    );
  }

  return (
    <View
      className="flex-row gap-1 border-t border-gray-200 bg-white px-3 pt-2.5 dark:border-slate-800 dark:bg-slate-950"
      style={{
        paddingBottom: Math.max(insets.bottom, 0) + 12,
        minHeight: Math.max(insets.bottom, 0) + 67,
      }}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
              ? options.title
              : route.name;
        const isFocused = state.index === index;

        return (
          <Pressable
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            onPress={() => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });

              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name, route.params);
              }
            }}
            className={`min-h-[52px] flex-1 items-center justify-center gap-0.5 rounded-xl ${
              isFocused
                ? 'bg-blue-50 dark:bg-blue-500/20'
                : 'bg-white active:bg-gray-50 dark:bg-slate-950 dark:active:bg-slate-900'
            }`}>
            <MaterialIcons
              name={tabIconName(route.name)}
              size={24}
              color={isFocused ? activeTint : isDarkMode ? '#94a3b8' : inactiveTint}
            />
            <Text
              selectable
              numberOfLines={1}
              className={`text-xs font-bold ${
                isFocused ? 'text-blue-600 dark:text-blue-300' : 'text-gray-500 dark:text-slate-400'
              }`}>
              {String(label)}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs tabBar={(props) => <ChatTabBar {...props} />} screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" options={{ title: 'Messages' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  );
}
