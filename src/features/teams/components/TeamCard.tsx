import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/shared/theme';
import { shadows } from '@/shared/theme';
import { FavouriteButton } from '@/features/favourites/components/FavouriteButton';
import type { Team } from '../types';

export type TeamCardProps = {
  team: Team;
  cardNumber: number;
  onPress: () => void;
  favouriteSlot?: ReactNode;
};

export function TeamCard({
  team,
  cardNumber,
  onPress,
}: TeamCardProps) {
  const { palette, typography, spacing, radius } = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={team.name}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        {
          borderRadius: radius.lg,
          backgroundColor: palette.surface,
          ...shadows.card,
          opacity: pressed ? 0.9 : 1,
        },
      ]}
    >
      {team.banner ? (
        <Image
          source={{ uri: team.banner }}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          cachePolicy="disk"
          placeholder={palette.border}
        />
      ) : (
        <View
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: palette.background },
          ]}
        />
      )}

      <LinearGradient
        pointerEvents="none"
        colors={['rgba(11,18,32,0.82)', 'rgba(11,18,32,0.18)', 'rgba(11,18,32,0.92)']}
        locations={[0, 0.55, 1]}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.topRow, { padding: spacing.md }]}>
        <Text style={[typography.subtitle, { color: '#FFFFFF' }]}>
          #{String(cardNumber).padStart(3, '0')}
        </Text>
        <FavouriteButton team={team} size={20} />
      </View>

      <View style={styles.crestContainer}>
        {team.badge ? (
          <Image
            source={{ uri: team.badge }}
            style={styles.crest}
            contentFit="contain"
            cachePolicy="disk"
            placeholder={palette.border}
            transition={150}
          />
        ) : (
          <View style={[styles.crest, { backgroundColor: palette.surface }]} />
        )}
      </View>

      <View style={[styles.bottomRow, { padding: spacing.md }]}>
        <View style={styles.teamInfo}>
          <Text
            numberOfLines={1}
            ellipsizeMode="tail"
            style={[typography.subtitle, { color: '#FFFFFF' }]}
          >
            {team.name}
          </Text>
          {team.stadium ? (
            <Text
              numberOfLines={1}
              ellipsizeMode="tail"
              style={[typography.caption, { color: 'rgba(255,255,255,0.72)' }]}
            >
              {team.stadium}
            </Text>
          ) : null}
        </View>
        {team.league ? (
          <View
            style={[
              styles.leaguePill,
              {
                borderRadius: radius.pill,
                backgroundColor: palette.accent,
                paddingHorizontal: spacing.sm,
              },
            ]}
          >
            <Text
              numberOfLines={1}
              style={[typography.caption, { color: '#0B1220' }]}
            >
              {team.league}
            </Text>
          </View>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 200,
    overflow: 'hidden',
  },
  topRow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  crestContainer: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  crest: {
    width: 104,
    height: 104,
  },
  bottomRow: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  stadium: {
    flexShrink: 1,
  },
  teamInfo: {
    flex: 1,
    minWidth: 0,
  },
  leaguePill: {
    minHeight: 28,
    maxWidth: '55%',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
