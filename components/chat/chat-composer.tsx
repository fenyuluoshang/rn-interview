import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import type { RefObject } from 'react';
import type { TextInput as TextInputType } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppTheme } from '@/components/app-theme';
import { Pressable, TextInput, View } from '@/tw';

type ChatComposerProps = {
  inputRef: RefObject<TextInputType | null>;
  value: string;
  onChangeText: (value: string) => void;
  onSend: () => void;
};

export function ChatComposer({ inputRef, value, onChangeText, onSend }: ChatComposerProps) {
  const insets = useSafeAreaInsets();
  const { isDarkMode } = useAppTheme();

  return (
    <View
      className="border-t border-gray-200 bg-white px-4 pt-4 dark:border-slate-800 dark:bg-slate-950"
      style={{ paddingBottom: Math.max(insets.bottom, 0) + 16 }}>
      <View className="flex-row items-end gap-3">
        <View className="max-h-32 min-h-11 flex-1 rounded-lg border border-gray-200 bg-gray-100 px-3 py-2 dark:border-slate-700 dark:bg-slate-900">
          <TextInput
            ref={inputRef}
            value={value}
            onChangeText={onChangeText}
            placeholder="Type your message..."
            placeholderTextColor={isDarkMode ? '#94a3b8' : '#6b7280'}
            multiline
            returnKeyType="send"
            onSubmitEditing={onSend}
            className="max-h-[108px] min-h-[26px] w-full shrink flex-wrap p-0 text-base leading-[21px] text-gray-900 dark:text-slate-100"
          />
        </View>
        <Pressable
          accessibilityRole="button"
          onPress={onSend}
          className="h-11 w-11 items-center justify-center rounded-lg bg-blue-500 active:bg-blue-600">
          <MaterialIcons name="send" size={22} color="#ffffff" />
        </Pressable>
      </View>
    </View>
  );
}
