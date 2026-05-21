import MaterialIcons from '@expo/vector-icons/MaterialIcons';

import { useAppTheme } from '@/components/app-theme';
import { Text, View } from '@/tw';

export function ChatEmptyState() {
  const { isDarkMode } = useAppTheme();

  return (
    <View className="min-h-[360px] items-center justify-center gap-3">
      <MaterialIcons name="chat-bubble-outline" size={48} color={isDarkMode ? '#475569' : '#d1d5db'} />
      <Text selectable className="text-[15px] text-gray-500 dark:text-slate-400">
        No conversations found
      </Text>
    </View>
  );
}
