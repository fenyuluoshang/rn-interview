import { Text, View } from '@/tw';

type ChatAvatarProps = {
  label: string;
  size?: number;
};

export function ChatAvatar({ label, size = 48 }: ChatAvatarProps) {
  const textSizeClass = size <= 36 ? 'text-xs' : 'text-sm';

  return (
    <View
      className="items-center justify-center bg-blue-500 shadow-[0_6px_16px_rgba(37,99,235,0.22)]"
      style={{ width: size, height: size, borderRadius: size / 2 }}>
      <Text
        selectable
        className={`font-bold text-white ${textSizeClass}`}>
        {label}
      </Text>
    </View>
  );
}
