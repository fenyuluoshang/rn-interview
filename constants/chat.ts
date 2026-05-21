export type Conversation = {
  id: string;
  name: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
  avatar: string;
  status: string;
};

export type ChatMessage = {
  id: string;
  sender: 'user' | 'other';
  content: string;
  timestamp: string;
  avatar?: string;
};

export type MockPage<T> = {
  items: T[];
  page: number;
  nextPage: number;
};

const MOCK_DELAY_MS = 800;
const MOCK_PAGE_SIZE = 20;

const conversationSeeds: Conversation[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    lastMessage: "That sounds great! Let's meet up...",
    timestamp: '2m ago',
    unread: 2,
    avatar: 'SC',
    status: 'Active 2m ago',
  },
  {
    id: '2',
    name: 'Alex Johnson',
    lastMessage: "Sure, I'll send you the files",
    timestamp: '1h ago',
    unread: 0,
    avatar: 'AJ',
    status: 'Active 1h ago',
  },
  {
    id: '3',
    name: 'Design Team',
    lastMessage: 'Everyone: New mockups are ready!',
    timestamp: '3h ago',
    unread: 5,
    avatar: 'DT',
    status: '5 members online',
  },
  {
    id: '4',
    name: 'Maya Patel',
    lastMessage: 'Thanks for the update!',
    timestamp: 'Yesterday',
    unread: 0,
    avatar: 'MP',
    status: 'Active yesterday',
  },
  {
    id: '5',
    name: 'Dev Sync',
    lastMessage: 'John: Code review completed',
    timestamp: 'Yesterday',
    unread: 0,
    avatar: 'DS',
    status: 'Active yesterday',
  },
];

const messageSeeds: ChatMessage[] = [
  {
    id: '1',
    sender: 'other',
    content: 'Hey! How are you doing?',
    timestamp: '10:30 AM',
    avatar: 'SC',
  },
  {
    id: '2',
    sender: 'user',
    content: 'Hi Sarah! Doing great, thanks for asking! How about you?',
    timestamp: '10:31 AM',
  },
  {
    id: '3',
    sender: 'other',
    content: 'All good here! Just finished the project',
    timestamp: '10:32 AM',
    avatar: 'SC',
  },
  {
    id: '4',
    sender: 'user',
    content: "That sounds great! Let's meet up and discuss it",
    timestamp: '10:33 AM',
  },
  {
    id: '5',
    sender: 'other',
    content: 'Sure! How about tomorrow at 3 PM?',
    timestamp: '10:35 AM',
    avatar: 'SC',
  },
];

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function buildConversations(page = 1): Conversation[] {
  const startIndex = (page - 1) * MOCK_PAGE_SIZE;

  return Array.from({ length: MOCK_PAGE_SIZE }, (_, index) => {
    const itemIndex = startIndex + index;
    const seed = conversationSeeds[itemIndex % conversationSeeds.length];
    const round = Math.floor(itemIndex / conversationSeeds.length);
    const id = String(itemIndex + 1);

    if (round === 0) {
      return { ...seed, id };
    }

    return {
      ...seed,
      id,
      name: `${seed.name} ${round + 1}`,
      unread: index % 4 === 0 ? seed.unread + round : seed.unread,
      timestamp: index % 3 === 0 ? `${index + 2}h ago` : seed.timestamp,
    };
  });
}

function buildChatMessages(conversationId: string, page = 1, avatar?: string): ChatMessage[] {
  const startIndex = (page - 1) * MOCK_PAGE_SIZE;

  return Array.from({ length: MOCK_PAGE_SIZE }, (_, index) => {
    const itemIndex = startIndex + index;
    const seed = messageSeeds[itemIndex % messageSeeds.length];
    const round = Math.floor(itemIndex / messageSeeds.length);
    const hour = Math.max(0, 9 - (page - 1) * 3 + Math.floor(index / 8));

    return {
      ...seed,
      id: `${conversationId}-${itemIndex + 1}`,
      content: round === 0 ? seed.content : `${seed.content} (${round + 1})`,
      timestamp: `${String(hour).padStart(2, '0')}:${index % 2 === 0 ? '00' : '30'} AM`,
      avatar: seed.sender === 'other' ? avatar ?? seed.avatar : undefined,
    };
  });
}

export const conversations = buildConversations();
export const initialMessages = buildChatMessages('1', 1, conversations[0]?.avatar);

export async function fetchConversations(page = 1): Promise<MockPage<Conversation>> {
  await wait(MOCK_DELAY_MS);
  return {
    items: buildConversations(page),
    page,
    nextPage: page + 1,
  };
}

export async function fetchChatMessages(
  conversationId: string,
  page = 1,
  avatar?: string
): Promise<MockPage<ChatMessage>> {
  await wait(MOCK_DELAY_MS);
  return {
    items: buildChatMessages(conversationId, page, avatar),
    page,
    nextPage: page + 1,
  };
}
