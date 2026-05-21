import { Link } from 'expo-router';

import { Text, View } from '@/tw';

export default function ModalScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-white p-5 dark:bg-slate-950">
      <Text selectable className="text-3xl font-bold text-gray-900 dark:text-slate-100">
        This is a modal
      </Text>
      <Link href="/" dismissTo className="mt-[15px] py-[15px]">
        <Text selectable className="text-base text-blue-500">
          Go to home screen
        </Text>
      </Link>
    </View>
  );
}
