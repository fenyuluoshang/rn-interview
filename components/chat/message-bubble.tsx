import { ChatAvatar } from '@/components/chat-avatar';
import type { ChatMessage } from '@/constants/chat';
import { Text, View } from '@/tw';

type MessageBubbleProps = {
  message: ChatMessage;
  defaultAvatar: string;
  maxWidth: number;
};

export function MessageBubble({ message, defaultAvatar, maxWidth }: MessageBubbleProps) {
  const isUser = message.sender === 'user';

  return (
    <View className={`flex-row ${isUser ? 'justify-end' : 'justify-start'}`}>
      <View
        className={`min-w-0 shrink flex-row items-end gap-2 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
        style={{ maxWidth }}>
        {!isUser ? <ChatAvatar label={message.avatar ?? defaultAvatar} size={32} /> : null}
        <View className="min-w-0 shrink gap-1">
          <View
            className={`max-w-full shrink px-3.5 py-[9px] ${
              isUser
                ? 'rounded-[10px] rounded-br-sm bg-blue-500'
                : 'rounded-[10px] rounded-bl-sm bg-gray-200 dark:bg-slate-800'
            }`}>
            <Text
              selectable
              className={`shrink flex-wrap text-[15px] leading-[21px] ${
                isUser ? 'text-white' : 'text-gray-900 dark:text-slate-100'
              }`}>
              {message.content}
            </Text>
          </View>
          <Text
            selectable
            className={`text-xs tabular-nums text-gray-500 dark:text-slate-500 ${isUser ? 'text-right' : 'text-left'}`}>
            {message.timestamp}
          </Text>
        </View>
      </View>
    </View>
  );
}
