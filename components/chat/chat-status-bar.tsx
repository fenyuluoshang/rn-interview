import { Text, View } from '@/tw';

type ChatStatusBarProps = {
  status: string;
};

export function ChatStatusBar({ status }: ChatStatusBarProps) {
  return (
    <View className="items-center border-b border-gray-200 bg-gray-50 px-4 py-2 dark:border-slate-800 dark:bg-slate-900">
      <Text selectable className="text-xs text-gray-600 dark:text-slate-300">
        {status}
      </Text>
    </View>
  );
}
