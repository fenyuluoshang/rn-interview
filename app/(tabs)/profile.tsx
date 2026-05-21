import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppTheme } from '@/components/app-theme';
import { LogoutButton } from '@/components/profile/logout-button';
import { ProfileFooter } from '@/components/profile/profile-footer';
import { ProfileHeaderCard } from '@/components/profile/profile-header-card';
import { ProfileRow, type ProfileRowConfig } from '@/components/profile/profile-row';
import { ProfileTitleHeader } from '@/components/profile/profile-title-header';
import { ScrollView, View } from '@/tw';

const profileSections: ProfileRowConfig[] = [
  {
    icon: 'person-outline',
    label: 'Edit Profile',
    description: 'Update your name, bio, and photo',
  },
  {
    icon: 'notifications-none',
    label: 'Notifications',
    description: 'Manage notification preferences',
  },
  {
    icon: 'lock-outline',
    label: 'Privacy & Security',
    description: 'Control who can message you',
  },
  {
    icon: 'dark-mode',
    label: 'Dark Mode',
    description: 'Toggle dark mode theme',
    toggle: true,
  },
  {
    icon: 'settings',
    label: 'Settings',
    description: 'App preferences and more',
  },
];

export default function ProfileScreen() {
  const { isDarkMode, setDarkMode } = useAppTheme();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const isDesktop = width >= 1024;

  return (
    <View className={`flex-1 bg-white dark:bg-slate-950 ${isDesktop ? 'ml-16' : 'ml-0'}`}>
      <ProfileTitleHeader topInset={Math.max(insets.top, 0)} />
      <ScrollView contentInsetAdjustmentBehavior="automatic" className="flex-1">
        <ProfileHeaderCard />
        <View>
          {profileSections.map((section) => (
            <ProfileRow
              key={section.label}
              item={section}
              darkMode={isDarkMode}
              onToggleDarkMode={setDarkMode}
            />
          ))}
        </View>
        <LogoutButton />
        <ProfileFooter />
      </ScrollView>
    </View>
  );
}
