import MaterialIcons from '@expo/vector-icons/MaterialIcons';

import { Pressable, Text, View } from '@/tw';

export function LogoutButton() {
  return (
    <View className="p-6">
      <Pressable
        accessibilityRole="button"
        className="min-h-12 flex-row items-center justify-center gap-2 rounded-lg bg-red-50 px-4 py-3 active:bg-red-100 dark:bg-red-950/40 dark:active:bg-red-950">
        <MaterialIcons name="logout" size={19} color="#dc2626" />
        <Text selectable className="text-base font-bold text-red-600">
          Log Out
        </Text>
      </Pressable>
    </View>
  );
}
