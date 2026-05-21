import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useWindowDimensions, type TextInput as TextInputType } from 'react-native';

import { ChatComposer } from '@/components/chat/chat-composer';
import { ChatHeader } from '@/components/chat/chat-header';
import { ChatStatusBar } from '@/components/chat/chat-status-bar';
import { MessageList } from '@/components/chat/message-list';
import { conversations, fetchChatMessages, type ChatMessage } from '@/constants/chat';
import { KeyboardAvoidingView, Text, View } from '@/tw';

function formatMessageTime() {
  return new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function ChatWindowScreen() {
  const { width } = useWindowDimensions();
  const { id } = useLocalSearchParams<{ id: string }>();
  const conversation = useMemo(
    () => conversations.find((item) => item.id === id) ?? conversations[0],
    [id]
  );
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingPrevious, setIsLoadingPrevious] = useState(false);
  const [scrollToEndKey, setScrollToEndKey] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const inputRef = useRef<TextInputType>(null);
  const nextPageRef = useRef(1);
  const isLoadingPreviousRef = useRef(false);
  const bubbleMaxWidth = Math.min(width * 0.82, 560);

  useEffect(() => {
    let isMounted = true;

    setIsLoading(true);
    isLoadingPreviousRef.current = false;
    fetchChatMessages(id ?? '1', 1, conversation.avatar).then((response) => {
      if (!isMounted) {
        return;
      }

      setMessages(response.items);
      nextPageRef.current = response.nextPage;
      setIsLoading(false);
      setScrollToEndKey((currentKey) => currentKey + 1);
    });

    return () => {
      isMounted = false;
    };
  }, [conversation.avatar, id]);

  const loadPreviousPage = () => {
    if (isLoading || isLoadingPreviousRef.current) {
      return;
    }

    isLoadingPreviousRef.current = true;
    setIsLoadingPrevious(true);
    fetchChatMessages(id ?? '1', nextPageRef.current, conversation.avatar).then((response) => {
      setMessages((currentMessages) => [...response.items, ...currentMessages]);
      nextPageRef.current = response.nextPage;
      isLoadingPreviousRef.current = false;
      setIsLoadingPrevious(false);
    });
  };

  const sendMessage = () => {
    const content = inputValue.trim();

    if (!content) {
      return;
    }

    setMessages((currentMessages) => [
      ...currentMessages,
      {
        id: String(currentMessages.length + 1),
        sender: 'user',
        content,
        timestamp: formatMessageTime(),
      },
    ]);
    setScrollToEndKey((currentKey) => currentKey + 1);
    setInputValue('');
    inputRef.current?.focus();
  };

  return (
    <KeyboardAvoidingView
      behavior={process.env.EXPO_OS === 'ios' ? 'padding' : undefined}
      className="flex-1 bg-white dark:bg-slate-950">
      <Stack.Screen options={{ headerShown: false }} />
      <ChatHeader title={conversation.name} />
      <ChatStatusBar status={conversation.status} />
      {isLoading ? (
        <View className="flex-1 items-center justify-center bg-gray-50 px-4 dark:bg-slate-950">
          <Text selectable className="text-[15px] text-gray-500 dark:text-slate-400">
            Loading messages...
          </Text>
        </View>
      ) : (
        <MessageList
          messages={messages}
          avatar={conversation.avatar}
          bubbleMaxWidth={bubbleMaxWidth}
          isLoadingPrevious={isLoadingPrevious}
          scrollToEndKey={scrollToEndKey}
          onLoadPrevious={loadPreviousPage}
        />
      )}
      <ChatComposer
        inputRef={inputRef}
        value={inputValue}
        onChangeText={setInputValue}
        onSend={sendMessage}
      />
    </KeyboardAvoidingView>
  );
}
