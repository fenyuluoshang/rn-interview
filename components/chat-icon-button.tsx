import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import type { ComponentProps } from 'react';

import { Pressable } from '@/tw';

type ChatIconButtonProps = {
  name: ComponentProps<typeof MaterialIcons>['name'];
  color?: string;
  backgroundColor?: string;
  onPress?: () => void;
  size?: number;
};

export function ChatIconButton({
  name,
  color = '#4b5563',
  backgroundColor = 'transparent',
  onPress,
  size = 24,
}: ChatIconButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className="h-10 w-10 items-center justify-center rounded-full active:bg-gray-100"
      style={{ backgroundColor }}>
      <MaterialIcons name={name} size={size} color={color} />
    </Pressable>
  );
}
