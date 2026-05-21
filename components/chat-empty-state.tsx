import MaterialIcons from '@expo/vector-icons/MaterialIcons';

import { Text, View } from '@/tw';

export function ChatEmptyState() {
  return (
    <View className="min-h-[360px] items-center justify-center gap-3">
      <MaterialIcons name="chat-bubble-outline" size={48} color="#d1d5db" />
      <Text selectable className="text-[15px] text-gray-500">
        No conversations found
      </Text>
    </View>
  );
}
