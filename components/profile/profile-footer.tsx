import { Text, View } from '@/tw';

export function ProfileFooter() {
  return (
    <View className="items-center gap-1.5 border-t border-gray-200 px-6 py-4">
      <Text selectable className="text-xs text-gray-500">
        Chat App v1.0.0
      </Text>
      <Text selectable className="text-xs text-gray-400">
        Copyright 2024 All rights reserved
      </Text>
    </View>
  );
}
