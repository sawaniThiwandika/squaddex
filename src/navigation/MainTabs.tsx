import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Image } from 'expo-image';
import { FlatList, Pressable, StyleSheet, Switch, Text, View } from 'react-native';

import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { logout, selectFullName, selectUser } from '@/features/auth/authSlice';
import { selectThemeMode, setMode } from '@/features/settings/themeSlice';
import { FavouriteButton } from '@/features/favourites/components/FavouriteButton';
import {
  selectFavouriteCount,
  selectFavouriteList,
} from '@/features/favourites/favouritesSlice';
import type { Team } from '@/features/teams/types';
import { EmptyView } from '@/shared/components/EmptyView';
import { Icon } from '@/shared/components/Icon';
import { Screen } from '@/shared/components/Screen';
import { useTheme } from '@/shared/theme';
import { OfflineBanner } from '@/features/offline/OfflineBanner';
import { useNetworkStatus } from '@/features/offline/useNetworkStatus';
import { HomeStack } from './HomeStack';
import type { MainTabParamList, MainTabScreenProps } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

function SquadScreen({ navigation }: MainTabScreenProps<'Squad'>) {
  const { palette, typography, spacing, radius } = useTheme();
  const { isOffline } = useNetworkStatus();
  const teams = useAppSelector(selectFavouriteList);
  const count = useAppSelector(selectFavouriteCount);

  return (
    <Screen>
      <View
        style={[
          styles.header,
          { paddingHorizontal: spacing.lg, paddingTop: spacing.lg },
        ]}
      >
        <Text style={[typography.display, { color: palette.text }]}>
          Your Squad
        </Text>
        <View
          style={[
            styles.countPill,
            {
              borderRadius: radius.pill,
              backgroundColor: palette.accent,
              paddingHorizontal: spacing.sm,
            },
          ]}
        >
          <Text style={[typography.button, { color: '#0B1220' }]}>
            {count === 1 ? '1 card' : `${count} cards`}
          </Text>
        </View>
      </View>

      <OfflineBanner isOffline={isOffline} />

      {teams.length === 0 ? (
        <EmptyView
          icon="heart"
          title="No cards yet"
          subtitle="Tap the heart on any team to collect it."
          actionLabel="Browse teams"
          onAction={() =>
            navigation.navigate('Home', { screen: 'TeamList', params: undefined })
          }
          containerStyle={[
            styles.emptyCard,
            {
              borderColor: palette.border,
              borderRadius: radius.lg,
              backgroundColor: palette.surface,
            },
          ]}
        />
      ) : (
        <FlatList
          data={teams}
          keyExtractor={(team) => team.id}
          contentContainerStyle={[
            styles.list,
            { paddingHorizontal: spacing.lg, paddingBottom: spacing.lg },
          ]}
          renderItem={({ item, index }: { item: Team; index: number }) => (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={item.name}
              onPress={() =>
                navigation.navigate('Home', {
                  screen: 'TeamDetails',
                  params: { teamId: item.id },
                })
              }
              style={({ pressed }) => [
                styles.row,
                {
                  borderRadius: radius.lg,
                  backgroundColor: palette.surface,
                  borderColor: palette.border,
                  opacity: pressed ? 0.82 : 1,
                },
              ]}
            >
              {item.badge ? (
                <Image
                  source={{ uri: item.badge }}
                  style={styles.crest}
                  contentFit="contain"
                  cachePolicy="disk"
                  placeholder={palette.border}
                />
              ) : (
                <View
                  style={[
                    styles.crest,
                    { backgroundColor: palette.background, borderRadius: radius.md },
                  ]}
                />
              )}

              <View style={styles.teamInfo}>
                <Text numberOfLines={1} style={[typography.subtitle, { color: palette.text }]}>
                  {item.name}
                </Text>
                {item.stadium ? (
                  <Text numberOfLines={1} style={[typography.caption, { color: palette.muted }]}>
                    {item.stadium}
                  </Text>
                ) : null}
              </View>

              <Text style={[typography.subtitle, { color: palette.accent }]}>
                #{String(index + 1).padStart(3, '0')}
              </Text>
              <FavouriteButton team={item} size={20} />
            </Pressable>
          )}
        />
      )}
    </Screen>
  );
}

function ProfileScreen({}: MainTabScreenProps<'Profile'>) {
  const { palette, typography, spacing, radius } = useTheme();
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);
  const fullName = useAppSelector(selectFullName);
  const themeMode = useAppSelector(selectThemeMode);

  return (
    <Screen>
      <View
        style={[
          styles.profileHeader,
          { paddingHorizontal: spacing.lg, paddingTop: spacing.xl },
        ]}
      >
        <View
          style={[
            styles.profileAvatarRing,
            {
              borderRadius: radius.pill,
              borderColor: palette.accent,
              backgroundColor: palette.surface,
            },
          ]}
        >
          {user?.image ? (
            <Image
              source={{ uri: user.image }}
              style={styles.profileAvatar}
              contentFit="cover"
              cachePolicy="disk"
              placeholder={palette.border}
            />
          ) : (
            <Icon name="user" size={40} color={palette.muted} />
          )}
        </View>

        <Text style={[typography.display, styles.profileName, { color: palette.text }]}>
          {fullName}
        </Text>
        {user?.email ? (
          <Text style={[typography.body, { color: palette.muted }]}>
            {user.email}
          </Text>
        ) : null}
      </View>

      <View style={[styles.profileRows, { paddingHorizontal: spacing.lg }]}>
        <View
          style={[
            styles.profileRow,
            {
              borderRadius: radius.lg,
              backgroundColor: palette.surface,
              borderColor: palette.border,
            },
          ]}
        >
          <View style={styles.profileRowLabel}>
            <Icon name="moon" size={20} color={palette.text} />
            <Text style={[typography.body, { color: palette.text }]}>Dark mode</Text>
          </View>
          <Switch
            value={themeMode === 'dark'}
            onValueChange={(value) => {
              dispatch(setMode(value ? 'dark' : 'light'));
            }}
            trackColor={{ false: palette.border, true: palette.accent }}
            thumbColor="#FFFFFF"
          />
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Sign out"
          onPress={() => {
            void dispatch(logout());
          }}
          style={({ pressed }) => [
            styles.profileRow,
            {
              borderRadius: radius.lg,
              backgroundColor: 'transparent',
              borderColor: palette.error,
              opacity: pressed ? 0.7 : 1,
            },
          ]}
        >
          <View style={styles.profileRowLabel}>
            <Icon name="log-out" size={20} color={palette.error} />
            <Text style={[typography.body, { color: palette.error }]}>Sign out</Text>
          </View>
        </Pressable>
      </View>
    </Screen>
  );
}

export function MainTabs() {
  const { palette, typography } = useTheme();
  const favouriteCount = useAppSelector(selectFavouriteCount);

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: palette.accent,
        tabBarInactiveTintColor: palette.muted,
        tabBarStyle: {
          minHeight: 56,
          height: 56,
          backgroundColor: palette.surface,
          borderTopColor: palette.border,
        },
        tabBarLabelStyle: {
          fontFamily: typography.button.fontFamily,
          fontSize: 12,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeStack}
        options={{
          tabBarIcon: ({ color, size }) => <Icon name="home" size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="Squad"
        component={SquadScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Icon name="users" size={size} color={color} />,
          tabBarBadge: favouriteCount > 0 ? favouriteCount : undefined,
          tabBarBadgeStyle: {
            backgroundColor: palette.accent,
            color: '#0B1220',
          },
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Icon name="user" size={size} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },
  countPill: {
    minWidth: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    gap: 12,
  },
  row: {
    minHeight: 76,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    gap: 12,
  },
  crest: {
    width: 48,
    height: 48,
  },
  teamInfo: {
    flex: 1,
  },
  emptyCard: {
    flex: 0,
    minHeight: 260,
    marginHorizontal: 16,
    marginTop: 24,
    borderWidth: 1,
    borderStyle: 'dashed',
  },
  profileHeader: {
    alignItems: 'center',
  },
  profileAvatarRing: {
    width: 108,
    height: 108,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileAvatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
  },
  profileName: {
    marginTop: 12,
    textAlign: 'center',
  },
  profileRows: {
    gap: 12,
    marginTop: 24,
  },
  profileRow: {
    minHeight: 56,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  profileRowLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
});
