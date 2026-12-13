import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useEffect, useMemo, useRef, useState } from 'react';
import { FlatList, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useWindowDimensions } from 'react-native';

import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { selectUser } from '@/features/auth/authSlice';
import { LEAGUES, type League } from '@/features/teams/constants';
import { TeamCard } from '@/features/teams/components/TeamCard';
import { useGetTeamsByLeagueQuery } from '@/features/teams/teamsApi';
import { useGetTeamByIdQuery } from '@/features/teams/teamsApi';
import {
  selectFavouriteById,
  selectIsFavourite,
  toggleFavourite,
} from '@/features/favourites/favouritesSlice';
import { Button } from '@/shared/components/Button';
import type { Team } from '@/features/teams/types';
import { Icon } from '@/shared/components/Icon';
import { Screen } from '@/shared/components/Screen';
import { TextField } from '@/shared/components/TextField';
import { EmptyView } from '@/shared/components/EmptyView';
import { ErrorView } from '@/shared/components/ErrorView';
import { LoadingSkeleton } from '@/shared/components/LoadingSkeleton';
import { useTheme } from '@/shared/theme';
import { OfflineBanner } from '@/features/offline/OfflineBanner';
import { useNetworkStatus } from '@/features/offline/useNetworkStatus';
import {
  saveLeagueCache,
  selectAllLeagueCaches,
  selectLeagueCache,
} from '@/features/offline/cacheSlice';
import { pickTeams } from '@/features/offline/pickTeams';
import { formatTime } from '@/shared/utils/formatTime';
import type { HomeStackParamList, HomeStackScreenProps } from './types';

const Stack = createNativeStackNavigator<HomeStackParamList>();

function TeamListScreen({ navigation }: HomeStackScreenProps<'TeamList'>) {
  const { palette, typography, spacing, radius } = useTheme();
  const { width: windowWidth } = useWindowDimensions();
  const gridColumns = windowWidth >= 600 ? 3 : 2;
  const gridGap = spacing.sm;
  const availableWidth = windowWidth - spacing.lg * 2;
  const cardWidth =
    (availableWidth - gridGap * (gridColumns - 1)) / gridColumns;
  const { isOffline } = useNetworkStatus();
  const previousOffline = useRef(isOffline);
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);
  const firstName = user?.firstName ?? '';
  const [selectedLeague, setSelectedLeague] = useState<League>(LEAGUES[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const { data: teams, isLoading, isFetching, isError, refetch } =
    useGetTeamsByLeagueQuery(selectedLeague.apiName);
  const cachedEntry = useAppSelector(selectLeagueCache(selectedLeague.apiName));
  const selectedTeams = pickTeams(teams, cachedEntry);
  useEffect(() => {
    if (teams) {
      dispatch(
        saveLeagueCache({
          league: selectedLeague.apiName,
          teams,
        }),
      );
    }
  }, [dispatch, selectedLeague.apiName, teams]);
  useEffect(() => {
    if (previousOffline.current && !isOffline) {
      void refetch();
    }
    previousOffline.current = isOffline;
  }, [isOffline, refetch]);
  const filteredTeams = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return selectedTeams.teams;

    return selectedTeams.teams.filter(
      (team) =>
        team.name.toLowerCase().includes(query) ||
        team.stadium.toLowerCase().includes(query),
    );
  }, [selectedTeams, searchQuery]);

  return (
    <Screen>
      <View style={[styles.header, { paddingHorizontal: spacing.lg, paddingTop: spacing.lg }]}>
        <View style={styles.greeting}>
          <Text style={[typography.display, { color: palette.text }]}>
            Hi, {firstName}
          </Text>
          <Text style={[typography.body, { color: palette.muted }]}>
            {"Let's collect more!"}
          </Text>
        </View>

        <View
          style={[
            styles.avatar,
            {
              borderRadius: radius.pill,
              backgroundColor: palette.surface,
            },
          ]}
        >
          {user?.image ? (
            <Image
              source={{ uri: user.image }}
              style={styles.avatar}
              contentFit="cover"
              cachePolicy="disk"
              placeholder={palette.border}
              transition={150}
            />
          ) : (
            <Icon name="user" size={24} color={palette.muted} />
          )}
        </View>
      </View>

      <OfflineBanner isOffline={isOffline} />

      <View style={[styles.searchContainer, { paddingHorizontal: spacing.lg }]}>
        <TextField
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search teams..."
          leftIcon="search"
          returnKeyType="search"
        />
      </View>

      <View style={[styles.leagueStrip, { height: 72 }]}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[
            styles.leagueList,
            { paddingHorizontal: spacing.lg, gap: spacing.sm },
          ]}
        >
          {LEAGUES.map((league) => {
            const isSelected = selectedLeague.apiName === league.apiName;
            const foreground = isSelected ? '#0B1220' : palette.text;

            return (
              <Pressable
                key={league.apiName}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
                onPress={() => setSelectedLeague(league)}
                style={({ pressed }) => [
                  styles.leagueChip,
                  {
                    borderRadius: radius.lg,
                    backgroundColor: isSelected ? palette.accent : palette.surface,
                    borderColor: isSelected ? palette.accent : palette.border,
                    opacity: pressed ? 0.8 : 1,
                  },
                ]}
              >
                <Icon name={league.iconName} size={18} color={foreground} />
                <Text
                  numberOfLines={1}
                  style={[typography.caption, styles.leagueLabel, { color: foreground }]}
                >
                  {league.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {selectedTeams.isFromCache && selectedTeams.savedAt ? (
        <View
          style={[
            styles.cacheStatus,
            {
              marginHorizontal: spacing.lg,
              marginTop: spacing.sm,
              borderRadius: radius.md,
              backgroundColor: palette.surface,
            },
          ]}
        >
          <Text style={[typography.caption, { color: palette.muted }]}>
            Last updated {formatTime(selectedTeams.savedAt)}
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Refresh teams"
            disabled={isOffline}
            onPress={() => {
              void refetch();
            }}
            style={({ pressed }) => [
              styles.refreshButton,
              { opacity: isOffline ? 0.45 : pressed ? 0.7 : 1 },
            ]}
          >
            <Icon name="refresh-cw" size={18} color={palette.accent} />
          </Pressable>
        </View>
      ) : null}

      {isLoading && !selectedTeams.isFromCache ? (
        <View style={styles.stateContainer}>
          <LoadingSkeleton count={4} />
        </View>
      ) : isError && !selectedTeams.isFromCache && !(teams && teams.length > 0) ? (
        <ErrorView
          message="Check your connection and try again."
          onRetry={() => {
            void refetch();
          }}
        />
      ) : filteredTeams.length > 0 ? (
        <FlatList
          style={styles.teamFlatList}
          data={filteredTeams}
          refreshControl={
            <RefreshControl
              refreshing={isFetching}
              onRefresh={() => {
                void refetch();
              }}
              tintColor={palette.accent}
              colors={[palette.accent]}
            />
          }
          keyExtractor={(team) => team.id}
          numColumns={gridColumns}
          columnWrapperStyle={styles.cardRow}
          ListHeaderComponent={
            <View style={styles.sectionHeader}>
              <Text style={[typography.title, { color: palette.text }]}>
                Explore teams
              </Text>
              <Text style={[typography.caption, { color: palette.muted }]}>
                {filteredTeams.length} clubs
              </Text>
            </View>
          }
          contentContainerStyle={[
            styles.teamList,
            { paddingHorizontal: spacing.lg, paddingBottom: spacing.lg },
          ]}
          renderItem={({ item, index }: { item: Team; index: number }) => (
            <View style={[styles.cardCell, { width: cardWidth }]}>
              <TeamCard
                team={item}
                cardNumber={index + 1}
                onPress={() =>
                  navigation.navigate('TeamDetails', { teamId: item.id })
                }
              />
            </View>
          )}
        />
      ) : (
        <EmptyView
          icon="search"
          title="No teams found"
          subtitle={
            searchQuery.trim()
              ? 'No teams match your search.'
              : 'Try another league.'
          }
        />
      )}
    </Screen>
  );
}

function TeamDetailsScreen({
  route,
  navigation,
}: HomeStackScreenProps<'TeamDetails'>) {
  const { palette, typography, radius, spacing } = useTheme();
  const { isOffline } = useNetworkStatus();
  const previousOffline = useRef(isOffline);
  const dispatch = useAppDispatch();
  const { teamId } = route.params;
  const { data: team, isLoading, isError, refetch } =
    useGetTeamByIdQuery(teamId);
  useEffect(() => {
    if (previousOffline.current && !isOffline) {
      void refetch();
    }
    previousOffline.current = isOffline;
  }, [isOffline, refetch]);
  const favouriteSnapshot = useAppSelector(selectFavouriteById(teamId));
  const leagueCaches = useAppSelector(selectAllLeagueCaches);
  const cachedSnapshot =
    Object.values(leagueCaches)
      .flatMap((entry) => entry.teams)
      .find((cachedTeam) => cachedTeam.id === teamId) ?? null;
  const resolvedTeam = team ?? favouriteSnapshot ?? cachedSnapshot;
  const isFavourite = useAppSelector(selectIsFavourite(teamId));

  return (
    <Screen
      scroll={!isLoading && !isError && resolvedTeam !== null}
    >
      <View style={[styles.detailsBanner, { backgroundColor: palette.surface }]}>
        {resolvedTeam?.banner ? (
          <Image
            source={{ uri: resolvedTeam.banner }}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            cachePolicy="disk"
            placeholder={palette.border}
          />
        ) : null}

        <LinearGradient
          pointerEvents="none"
          colors={['rgba(11,18,32,0.15)', 'rgba(11,18,32,0.92)']}
          style={StyleSheet.absoluteFill}
        />

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={() => navigation.goBack()}
          style={({ pressed }) => [
            styles.backButton,
            {
              backgroundColor: palette.surface,
              borderRadius: radius.pill,
              opacity: pressed ? 0.7 : 1,
            },
          ]}
        >
          <Icon name="arrow-left" size={24} color={palette.text} />
        </Pressable>
      </View>

      <OfflineBanner isOffline={isOffline} />

      {isLoading && !resolvedTeam ? (
        <View style={{ paddingHorizontal: spacing.lg, paddingTop: spacing.lg }}>
          <LoadingSkeleton count={2} />
        </View>
      ) : isError && !resolvedTeam ? (
        <ErrorView
          message="Could not load team details."
          onRetry={() => {
            void refetch();
          }}
        />
      ) : resolvedTeam ? (
        <View style={styles.teamIdentity}>
          {resolvedTeam.badge ? (
            <Image
              source={{ uri: resolvedTeam.badge }}
              style={styles.detailsCrest}
              contentFit="contain"
              cachePolicy="disk"
              placeholder={palette.border}
              transition={150}
            />
          ) : (
            <View
              style={[
                styles.detailsCrest,
                { borderRadius: radius.pill, backgroundColor: palette.surface },
              ]}
            />
          )}

          <Text style={[typography.display, styles.teamName, { color: palette.text }]}>
            {resolvedTeam.name}
          </Text>

          <View
            style={[
              styles.infoChipRow,
              { paddingHorizontal: spacing.lg, gap: spacing.sm },
            ]}
          >
            {resolvedTeam.foundedYear !== null ? (
              <View
                style={[
                  styles.infoChip,
                  {
                    backgroundColor: palette.surface,
                    borderRadius: radius.md,
                    borderColor: palette.border,
                  },
                ]}
              >
                <Icon name="calendar" size={18} color={palette.accent} />
                <Text style={[typography.caption, { color: palette.muted }]}>
                  Founded
                </Text>
                <Text
                  numberOfLines={1}
                  style={[typography.button, { color: palette.text }]}
                >
                  {resolvedTeam.foundedYear}
                </Text>
              </View>
            ) : null}

            {resolvedTeam.country ? (
              <View
                style={[
                  styles.infoChip,
                  {
                    backgroundColor: palette.surface,
                    borderRadius: radius.md,
                    borderColor: palette.border,
                  },
                ]}
              >
                <Icon name="globe" size={18} color={palette.accent} />
                <Text style={[typography.caption, { color: palette.muted }]}>
                  Country
                </Text>
                <Text
                  numberOfLines={1}
                  style={[typography.button, styles.infoValue, { color: palette.text }]}
                >
                  {resolvedTeam.country}
                </Text>
              </View>
            ) : null}

            {resolvedTeam.stadium ? (
              <View
                style={[
                  styles.infoChip,
                  {
                    backgroundColor: palette.surface,
                    borderRadius: radius.md,
                    borderColor: palette.border,
                  },
                ]}
              >
                <Icon name="map-pin" size={18} color={palette.accent} />
                <Text style={[typography.caption, { color: palette.muted }]}>
                  Stadium
                </Text>
                <Text
                  numberOfLines={1}
                  style={[typography.button, styles.infoValue, { color: palette.text }]}
                >
                  {resolvedTeam.stadium}
                </Text>
              </View>
            ) : null}
          </View>

          {resolvedTeam.description ? (
            <View
              style={[
                styles.description,
                { paddingHorizontal: spacing.lg, paddingTop: spacing.xl },
              ]}
            >
              <Text
                style={[
                  typography.body,
                  styles.descriptionText,
                  { color: palette.text },
                ]}
              >
                {resolvedTeam.description}
              </Text>
            </View>
          ) : null}

          <View
            style={[
              styles.detailsAction,
              { paddingHorizontal: spacing.lg, paddingVertical: spacing.lg },
            ]}
          >
            <Button
              label={isFavourite ? 'In your Squad' : 'Add to Squad'}
              onPress={() => dispatch(toggleFavourite(resolvedTeam))}
              variant={isFavourite ? 'outline' : 'primary'}
              iconName={isFavourite ? 'check' : 'heart'}
              iconPosition="left"
            />
          </View>
        </View>
      ) : (
        <EmptyView
          icon="search"
          title="Team not found"
          subtitle="This team could not be found."
        />
      )}
    </Screen>
  );
}

export function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="TeamList" component={TeamListScreen} />
      <Stack.Screen name="TeamDetails" component={TeamDetailsScreen} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailsBanner: {
    height: 220,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButton: {
    position: 'absolute',
    top: 12,
    left: 12,
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  teamIdentity: {
    alignItems: 'center',
    marginTop: -48,
  },
  detailsCrest: {
    width: 96,
    height: 96,
  },
  teamName: {
    textAlign: 'center',
    marginTop: 8,
    paddingHorizontal: 16,
  },
  detailsAction: {
    width: '100%',
  },
  infoChipRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'stretch',
    marginTop: 16,
  },
  infoChip: {
    flex: 1,
    minHeight: 82,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    paddingHorizontal: 6,
  },
  infoValue: {
    maxWidth: '100%',
  },
  description: {
    width: '100%',
  },
  descriptionText: {
    lineHeight: 26,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  greeting: {
    flex: 1,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  leagueList: {
    marginTop: 8,
    alignItems: 'center',
  },
  searchContainer: {
    marginTop: 12,
  },
  leagueStrip: {
    flexShrink: 0,
  },
  teamFlatList: {
    flex: 1,
  },
  cacheStatus: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 12,
  },
  refreshButton: {
    width: 48,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  leagueChip: {
    minHeight: 52,
    minWidth: 108,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    borderWidth: 1,
  },
  leagueLabel: {
    textAlign: 'center',
  },
  stateContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  teamList: {
    paddingTop: 16,
  },
  sectionHeader: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  cardRow: {
    justifyContent: 'flex-start',
    gap: 8,
  },
  cardCell: {
    marginBottom: 12,
  },
});
