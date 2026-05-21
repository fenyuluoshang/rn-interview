import { Text, View } from '@/tw';

type ProfileTitleHeaderProps = {
  topInset: number;
};

export function ProfileTitleHeader({ topInset }: ProfileTitleHeaderProps) {
  return (
    <View
      className="min-h-16 justify-center border-b border-gray-200 bg-white px-4 pb-[15px] dark:border-slate-800 dark:bg-slate-950"
      style={{ paddingTop: topInset + 14, minHeight: topInset + 64 }}>
      <Text selectable className="text-[28px] font-extrabold text-gray-900 dark:text-slate-100">
        My Profile
      </Text>
    </View>
  );
}
