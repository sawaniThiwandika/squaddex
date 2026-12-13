import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Image } from 'expo-image';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { useAppSelector } from '@/app/hooks';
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
  const { palette, typography } = useTheme();

  return (
    <Screen>
      <View style={styles.placeholder}>
        <Text style={[typography.title, { color: palette.text }]}>Profile</Text>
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
});
