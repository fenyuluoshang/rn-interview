import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import type { ComponentProps } from 'react';
import { Switch } from 'react-native';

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
  return (
    <Pressable
      onPress={() => {
        if (item.toggle) {
          onToggleDarkMode(!darkMode);
        }
      }}
      className="flex-row items-center justify-between gap-4 border-b border-gray-200 bg-white px-6 py-4 active:bg-gray-50">
      <View className="flex-1 flex-row items-center gap-4">
        <View className="h-9 w-9 items-center justify-center rounded-lg bg-blue-100">
          <MaterialIcons name={item.icon} size={21} color="#2563eb" />
        </View>
        <View className="flex-1 gap-0.5">
          <Text selectable className="text-base font-semibold text-gray-900">
            {item.label}
          </Text>
          <Text selectable className="text-sm text-gray-500">
            {item.description}
          </Text>
        </View>
      </View>

      {item.toggle ? (
        <Switch
          value={darkMode}
          onValueChange={onToggleDarkMode}
          trackColor={{ false: '#d1d5db', true: '#93c5fd' }}
          thumbColor={darkMode ? '#2563eb' : '#ffffff'}
        />
      ) : (
        <MaterialIcons name="chevron-right" size={22} color="#9ca3af" />
      )}
    </Pressable>
  );
}
