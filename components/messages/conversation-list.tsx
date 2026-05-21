import type { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';

import type { Conversation } from '@/constants/chat';
import { ChatEmptyState } from '@/components/chat-empty-state';
import { ConversationRow } from '@/components/messages/conversation-row';
import { ScrollView, Text, View } from '@/tw';

type ConversationListProps = {
  conversations: Conversation[];
  isDesktop: boolean;
  isLoadingMore: boolean;
  onEndReached: () => void;
  onConversationPress: (id: string) => void;
};

export function ConversationList({
  conversations,
  isDesktop,
  isLoadingMore,
  onEndReached,
  onConversationPress,
}: ConversationListProps) {
  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
    const distanceFromBottom = contentSize.height - (contentOffset.y + layoutMeasurement.height);

    if (distanceFromBottom < 160) {
      onEndReached();
    }
  };

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      onScroll={handleScroll}
      scrollEventThrottle={100}
      contentContainerClassName={isDesktop ? 'pb-0' : 'pb-2.5'}
      className="flex-1 bg-white dark:bg-slate-950">
      {conversations.length > 0 ? (
        <>
          {conversations.map((conversation) => (
            <ConversationRow
              key={conversation.id}
              conversation={conversation}
              onPress={() => onConversationPress(conversation.id)}
            />
          ))}
          {isLoadingMore ? (
            <View className="h-14 items-center justify-center">
              <Text selectable className="text-[13px] text-gray-500 dark:text-slate-400">
                Loading more...
              </Text>
            </View>
          ) : null}
        </>
      ) : (
        <ChatEmptyState />
      )}
    </ScrollView>
  );
}
