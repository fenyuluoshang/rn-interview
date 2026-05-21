import { ChatAvatar } from "@/components/chat-avatar";
import type { Conversation } from "@/constants/chat";
import { Pressable, Text, View } from "@/tw";

type ConversationRowProps = {
  conversation: Conversation;
  onPress: () => void;
};

export function ConversationRow({
  conversation,
  onPress,
}: ConversationRowProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className="min-h-20 w-full flex-row items-center gap-3 border-b border-gray-200 bg-white px-4 py-[14px] active:bg-gray-50 dark:border-slate-800 dark:bg-slate-950 dark:active:bg-slate-900"
    >
      <ChatAvatar label={conversation.avatar} />
      <View className="min-w-0 flex-1 gap-[5px]">
        <View className="flex-row items-center">
          <Text
            selectable
            numberOfLines={1}
            className="flex-1 text-base font-bold text-gray-900 dark:text-slate-100"
          >
            {conversation.name}
          </Text>
        </View>
        <Text
          selectable
          numberOfLines={1}
          className="text-sm text-gray-600 dark:text-slate-300"
        >
          {conversation.lastMessage}
        </Text>
      </View>
      <View className="min-h-[50px] w-[72px] items-end justify-center gap-1">
        <View className="h-6 items-end justify-center">
          {conversation.unread > 0 ? (
            <View className="h-6 min-w-6 items-center justify-center rounded-full bg-blue-500 px-[7px]">
              <Text
                selectable
                className="text-xs font-extrabold tabular-nums text-white"
              >
                {conversation.unread}
              </Text>
            </View>
          ) : null}
        </View>
        <View className="h-[18px] justify-center">
          <Text
            selectable
            className="text-xs tabular-nums text-gray-500 dark:text-slate-500"
          >
            {conversation.timestamp}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
