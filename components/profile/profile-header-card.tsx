import { ChatAvatar } from '@/components/chat-avatar';
import { Text, View } from '@/tw';

export function ProfileHeaderCard() {
  return (
    <View className="flex-row items-center gap-4 border-b border-gray-200 bg-gray-50 p-6">
      <ChatAvatar label="JD" size={80} />
      <View className="flex-1 gap-[3px]">
        <Text selectable className="text-[22px] font-extrabold text-gray-900">
          John Doe
        </Text>
        <Text selectable className="text-sm text-gray-600">
          john.doe@example.com
        </Text>
        <Text selectable className="text-xs text-gray-500">
          Active since Jan 2024
        </Text>
      </View>
    </View>
  );
}
