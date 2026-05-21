import { useRouter } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ConversationList } from '@/components/messages/conversation-list';
import { ConversationSearch } from '@/components/messages/conversation-search';
import { MessagesHeader } from '@/components/messages/messages-header';
import { fetchConversations, type Conversation } from '@/constants/chat';
import { Text, View } from '@/tw';

export default function MessagesScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const nextPageRef = useRef(1);
  const isLoadingMoreRef = useRef(false);
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const isDesktop = width >= 1024;

  useEffect(() => {
    let isMounted = true;

    fetchConversations().then((response) => {
      if (!isMounted) {
        return;
      }

      setConversations(response.items);
      nextPageRef.current = response.nextPage;
      setIsLoading(false);
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const loadNextPage = () => {
    if (isLoading || isLoadingMoreRef.current || searchQuery.trim()) {
      return;
    }

    isLoadingMoreRef.current = true;
    setIsLoadingMore(true);
    fetchConversations(nextPageRef.current).then((response) => {
      setConversations((currentConversations) => [...currentConversations, ...response.items]);
      nextPageRef.current = response.nextPage;
      isLoadingMoreRef.current = false;
      setIsLoadingMore(false);
    });
  };

  const filteredConversations = useMemo(
    () =>
      conversations.filter((conversation) =>
        conversation.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
      ),
    [conversations, searchQuery]
  );

  return (
    <View className={`flex-1 bg-white dark:bg-slate-950 ${isDesktop ? 'ml-16' : 'ml-0'}`}>
      <MessagesHeader topInset={Math.max(insets.top, 0)} />
      <ConversationSearch value={searchQuery} onChangeText={setSearchQuery} />
      {isLoading ? (
        <View className="flex-1 items-center justify-center bg-white px-4 dark:bg-slate-950">
          <Text selectable className="text-[15px] text-gray-500 dark:text-slate-400">
            Loading conversations...
          </Text>
        </View>
      ) : (
        <ConversationList
          conversations={filteredConversations}
          isDesktop={isDesktop}
          isLoadingMore={isLoadingMore}
          onEndReached={loadNextPage}
          onConversationPress={(id) => router.push(`/chat/${id}`)}
        />
      )}
    </View>
  );
}
