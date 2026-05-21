import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import type { ComponentProps } from 'react';
import { Switch } from 'react-native';

import { useAppTheme } from '@/components/app-theme';
import { Pressable, Text, View } from '@/tw';

export type ProfileRowConfig = {
  icon: ComponentProps<typeof MaterialIcons>['name'];
  label: string;
  description: string;
  toggle?: boolean;
};

type ProfileRowProps = {
  item: ProfileRowConfig;
  darkMode: boolean;
  onToggleDarkMode: (value: boolean) => void;
};

export function ProfileRow({ item, darkMode, onToggleDarkMode }: ProfileRowProps) {
  const { isDarkMode } = useAppTheme();

  return (
    <Pressable
      onPress={() => {
        if (item.toggle) {
          onToggleDarkMode(!darkMode);
        }
      }}
      className="flex-row items-center justify-between gap-4 border-b border-gray-200 bg-white px-6 py-4 active:bg-gray-50 dark:border-slate-800 dark:bg-slate-950 dark:active:bg-slate-900">
      <View className="flex-1 flex-row items-center gap-4">
        <View className="h-9 w-9 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-500/20">
          <MaterialIcons name={item.icon} size={21} color={isDarkMode ? '#93c5fd' : '#2563eb'} />
        </View>
        <View className="flex-1 gap-0.5">
          <Text selectable className="text-base font-semibold text-gray-900 dark:text-slate-100">
            {item.label}
          </Text>
          <Text selectable className="text-sm text-gray-500 dark:text-slate-400">
            {item.description}
          </Text>
        </View>
      </View>

      {item.toggle ? (
        <Switch
          value={darkMode}
          onValueChange={onToggleDarkMode}
          trackColor={{ false: isDarkMode ? '#334155' : '#d1d5db', true: '#93c5fd' }}
          thumbColor={darkMode ? '#2563eb' : isDarkMode ? '#cbd5e1' : '#ffffff'}
        />
      ) : (
        <MaterialIcons name="chevron-right" size={22} color={isDarkMode ? '#64748b' : '#9ca3af'} />
      )}
    </Pressable>
  );
}
