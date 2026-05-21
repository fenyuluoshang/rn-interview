import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ChatIconButton } from '@/components/chat-icon-button';
import { Text, View } from '@/tw';

type ChatHeaderProps = {
  title: string;
};

export function ChatHeader({ title }: ChatHeaderProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View
      className="flex-row items-center justify-between gap-3 border-b border-gray-200 bg-white px-4 pb-3 dark:border-slate-800 dark:bg-slate-950"
      style={{
        paddingTop: Math.max(insets.top, 0) + 16,
        minHeight: Math.max(insets.top, 0) + 68,
      }}>
      <View className="flex-1 flex-row items-center gap-2">
        <ChatIconButton name="arrow-back" onPress={() => router.back()} />
        <View className="flex-1">
          <Text selectable numberOfLines={1} className="text-2xl font-extrabold text-gray-900 dark:text-slate-100">
            {title}
          </Text>
        </View>
      </View>
      <View className="flex-row items-center gap-0.5">
        <ChatIconButton name="phone" size={21} />
        <ChatIconButton name="videocam" size={22} />
        <ChatIconButton name="info-outline" size={22} />
      </View>
    </View>
  );
}
