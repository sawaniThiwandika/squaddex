import { useState } from 'react';
import { Animated, Pressable, StyleSheet } from 'react-native';

import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { Icon } from '@/shared/components/Icon';
import { useTheme } from '@/shared/theme';
import type { Team } from '@/features/teams/types';
import { selectIsFavourite, toggleFavourite } from '../favouritesSlice';

export type FavouriteButtonProps = {
  team: Team;
  size?: number;
};

export function FavouriteButton({ team, size = 24 }: FavouriteButtonProps) {
  const dispatch = useAppDispatch();
  const isFavourite = useAppSelector(selectIsFavourite(team.id));
  const { palette, radius } = useTheme();
  const [scale] = useState(() => new Animated.Value(1));

  const animatePress = () => {
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 0.82,
        duration: 90,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 120,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={
        isFavourite ? 'Remove from squad' : 'Add to squad'
      }
      onPress={() => {
        animatePress();
        dispatch(toggleFavourite(team));
      }}
      style={({ pressed }) => [
        styles.touchArea,
        {
          borderRadius: radius.pill,
          backgroundColor: isFavourite
            ? `${palette.accent}33`
            : 'transparent',
          opacity: pressed ? 0.75 : 1,
        },
      ]}
    >
      <Animated.View style={{ transform: [{ scale }] }}>
        <Icon
          name="heart"
          size={size}
          color={isFavourite ? palette.accent : palette.text}
        />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  touchArea: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
