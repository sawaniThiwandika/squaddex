import { Image } from 'expo-image';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { useAppSelector } from '@/app/hooks';
import { selectUser } from '@/features/auth/authSlice';
import { LEAGUES, type League } from '@/features/teams/constants';
import { Icon } from '@/shared/components/Icon';
import { Screen } from '@/shared/components/Screen';
import { useTheme } from '@/shared/theme';
import type { HomeStackParamList, HomeStackScreenProps } from './types';

const Stack = createNativeStackNavigator<HomeStackParamList>();

function TeamListScreen({}: HomeStackScreenProps<'TeamList'>) {
  const { palette, typography, spacing, radius } = useTheme();
  const user = useAppSelector(selectUser);
  const firstName = user?.firstName ?? '';
  const [selectedLeague, setSelectedLeague] = useState<League>(LEAGUES[0]);

  return (
    <Screen>
      <View style={[styles.header, { paddingHorizontal: spacing.lg, paddingTop: spacing.lg }]}>
        <View style={styles.greeting}>
          <Text style={[typography.display, { color: palette.text }]}>
            Hi, {firstName}
          </Text>
          <Text style={[typography.body, { color: palette.muted }]}>
            Let's collect more!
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
              transition={150}
            />
          ) : (
            <Icon name="user" size={24} color={palette.muted} />
          )}
        </View>
      </View>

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
                  borderRadius: radius.md,
                  backgroundColor: isSelected ? palette.accent : palette.surface,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
            >
              <Icon name={league.iconName} size={20} color={foreground} />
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
    </Screen>
  );
}

function TeamDetailsScreen({}: HomeStackScreenProps<'TeamDetails'>) {
  const { palette, typography } = useTheme();

  return (
    <Screen>
      <View style={styles.placeholder}>
        <Text style={[typography.title, { color: palette.text }]}>Team Details</Text>
      </View>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
    marginTop: 16,
  },
  leagueChip: {
    minHeight: 56,
    minWidth: 96,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  leagueLabel: {
    textAlign: 'center',
  },
});
