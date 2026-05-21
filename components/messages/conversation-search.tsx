import MaterialIcons from '@expo/vector-icons/MaterialIcons';

import { useAppTheme } from '@/components/app-theme';
import { TextInput, View } from '@/tw';

type ConversationSearchProps = {
  value: string;
  onChangeText: (value: string) => void;
};

export function ConversationSearch({ value, onChangeText }: ConversationSearchProps) {
  const { isDarkMode } = useAppTheme();

  return (
    <View className="border-b border-gray-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-950">
      <View className="min-h-[42px] flex-row items-center gap-2 rounded-lg border border-gray-200 bg-gray-100 px-3 dark:border-slate-700 dark:bg-slate-900">
        <MaterialIcons name="search" size={21} color={isDarkMode ? '#64748b' : '#9ca3af'} />
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder="Search conversations..."
          placeholderTextColor={isDarkMode ? '#94a3b8' : '#6b7280'}
          returnKeyType="search"
          className="min-h-10 flex-1 py-2 text-base text-gray-900 dark:text-slate-100"
        />
      </View>
    </View>
  );
}
