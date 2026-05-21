import { ChatAvatar } from '@/components/chat-avatar';
import { Text, View } from '@/tw';

export function ProfileHeaderCard() {
  return (
    <View className="flex-row items-center gap-4 border-b border-gray-200 bg-gray-50 p-6 dark:border-slate-800 dark:bg-slate-900">
      <ChatAvatar label="JD" size={80} />
      <View className="flex-1 gap-[3px]">
        <Text selectable className="text-[22px] font-extrabold text-gray-900 dark:text-slate-100">
          John Doe
        </Text>
        <Text selectable className="text-sm text-gray-600 dark:text-slate-300">
          john.doe@example.com
        </Text>
        <Text selectable className="text-xs text-gray-500 dark:text-slate-400">
          Active since Jan 2024
        </Text>
      </View>
    </View>
  );
}
