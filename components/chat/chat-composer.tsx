import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import type { RefObject } from 'react';
import type { TextInput as TextInputType } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Pressable, TextInput, View } from '@/tw';

type ChatComposerProps = {
  inputRef: RefObject<TextInputType | null>;
  value: string;
  onChangeText: (value: string) => void;
  onSend: () => void;
};

export function ChatComposer({ inputRef, value, onChangeText, onSend }: ChatComposerProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="border-t border-gray-200 bg-white px-4 pt-4"
      style={{ paddingBottom: Math.max(insets.bottom, 0) + 16 }}>
      <View className="flex-row items-end gap-3">
        <View className="max-h-32 min-h-11 flex-1 rounded-lg border border-gray-200 bg-gray-100 px-3 py-2">
          <TextInput
            ref={inputRef}
            value={value}
            onChangeText={onChangeText}
            placeholder="Type your message..."
            placeholderTextColor="#6b7280"
            multiline
            returnKeyType="send"
            onSubmitEditing={onSend}
            className="max-h-[108px] min-h-[26px] w-full shrink flex-wrap p-0 text-base leading-[21px] text-gray-900"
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
