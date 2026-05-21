import { ChatIconButton } from '@/components/chat-icon-button';
import { Text, View } from '@/tw';

type MessagesHeaderProps = {
  topInset: number;
};

export function MessagesHeader({ topInset }: MessagesHeaderProps) {
  return (
    <View
      className="min-h-16 flex-row items-center justify-between border-b border-gray-200 bg-white px-4 pb-[15px] dark:border-slate-800 dark:bg-slate-950"
      style={{ paddingTop: topInset + 14, minHeight: topInset + 64 }}>
      <Text selectable className="text-[26px] font-extrabold text-gray-900 dark:text-slate-100">
        Messages
      </Text>
      <ChatIconButton name="add" />
    </View>
  );
}
