import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import type { ComponentProps } from 'react';

import { useAppTheme } from '@/components/app-theme';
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
  const { isDarkMode } = useAppTheme();
  const iconColor = color === '#4b5563' && isDarkMode ? '#cbd5e1' : color;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className="h-10 w-10 items-center justify-center rounded-full active:bg-gray-100 dark:active:bg-slate-800"
      style={{ backgroundColor }}>
      <MaterialIcons name={name} size={size} color={iconColor} />
    </Pressable>
  );
}
