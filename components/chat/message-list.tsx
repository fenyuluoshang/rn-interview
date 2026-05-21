import { useLayoutEffect, useRef } from 'react';
import type {
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView as ScrollViewType,
} from 'react-native';

import type { ChatMessage } from '@/constants/chat';
import { MessageBubble } from '@/components/chat/message-bubble';
import { ScrollView, Text, View } from '@/tw';

type MessageListProps = {
  messages: ChatMessage[];
  avatar: string;
  bubbleMaxWidth: number;
  isLoadingPrevious: boolean;
  scrollToEndKey: number;
  onLoadPrevious: () => void;
};

export function MessageList({
  messages,
  avatar,
  bubbleMaxWidth,
  isLoadingPrevious,
  scrollToEndKey,
  onLoadPrevious,
}: MessageListProps) {
  const scrollRef = useRef<ScrollViewType>(null);
  const contentHeightRef = useRef(0);
  const restoreBaseHeightRef = useRef(0);
  const restoreBaseYRef = useRef(0);
  const shouldRestoreScrollRef = useRef(false);
  const scrollYRef = useRef(0);

  useLayoutEffect(() => {
    scrollRef.current?.scrollToEnd({ animated: false });
  }, [scrollToEndKey]);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    scrollYRef.current = event.nativeEvent.contentOffset.y;

    if (
      event.nativeEvent.contentOffset.y < 160 &&
      !isLoadingPrevious &&
      !shouldRestoreScrollRef.current
    ) {
      shouldRestoreScrollRef.current = true;
      restoreBaseHeightRef.current = contentHeightRef.current;
      restoreBaseYRef.current = event.nativeEvent.contentOffset.y;
      onLoadPrevious();
    }
  };

  const handleContentSizeChange = (_width: number, height: number) => {
    if (shouldRestoreScrollRef.current && !isLoadingPrevious) {
      const heightDelta = height - restoreBaseHeightRef.current;

      requestAnimationFrame(() => {
        scrollRef.current?.scrollTo({
          y: Math.max(0, restoreBaseYRef.current + heightDelta),
          animated: false,
        });
      });

      shouldRestoreScrollRef.current = false;
    }

    contentHeightRef.current = height;
  };

  return (
    <ScrollView
      ref={scrollRef}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerClassName="flex-grow justify-end gap-3 p-4"
      onContentSizeChange={handleContentSizeChange}
      onScroll={handleScroll}
      scrollEventThrottle={100}
      className="flex-1 bg-gray-50 dark:bg-slate-950">
      {isLoadingPrevious ? (
        <View className="h-10 items-center justify-center">
          <Text selectable className="text-[13px] text-gray-500 dark:text-slate-400">
            Loading earlier messages...
          </Text>
        </View>
      ) : null}
      {messages.map((message) => (
        <MessageBubble
          key={message.id}
          message={message}
          defaultAvatar={avatar}
          maxWidth={bubbleMaxWidth}
        />
      ))}
    </ScrollView>
  );
}
