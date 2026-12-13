import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/shared/components/Icon';
import { useTheme } from '@/shared/theme';

export type OfflineBannerProps = {
  isOffline: boolean;
};

export function OfflineBanner({ isOffline }: OfflineBannerProps) {
  const { palette, typography, spacing, radius } = useTheme();
  const translateY = useRef(new Animated.Value(-12)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: isOffline ? 0 : -12,
        duration: 220,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: isOffline ? 1 : 0,
        duration: 220,
        useNativeDriver: true,
      }),
    ]).start();
  }, [isOffline, opacity, translateY]);

  if (!isOffline) return null;

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.banner,
        {
          marginHorizontal: spacing.lg,
          marginTop: spacing.sm,
          borderRadius: radius.md,
          backgroundColor: palette.warning,
          opacity,
          transform: [{ translateY }],
        },
      ]}
    >
      <Icon name="wifi-off" size={20} color="#0B1220" />
      <Text style={[typography.caption, styles.text, { color: '#0B1220' }]}>
        You are offline. Showing saved data.
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  banner: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    gap: 8,
  },
  text: {
    flex: 1,
  },
});
