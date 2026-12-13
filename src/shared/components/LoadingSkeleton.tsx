import { useEffect, useState } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

import { useTheme } from '../theme';

export type LoadingSkeletonProps = {
  count: number;
};

export function LoadingSkeleton({ count }: LoadingSkeletonProps) {
  const { palette, spacing, radius } = useTheme();
  const [opacity] = useState(() => new Animated.Value(0.35));

  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.75,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.35,
          duration: 700,
          useNativeDriver: true,
        }),
      ]),
    );

    pulse.start();
    return () => pulse.stop();
  }, [opacity]);

  return (
    <View style={{ gap: spacing.md }}>
      {Array.from({ length: Math.max(0, count) }, (_, index) => (
        <Animated.View
          key={index}
          style={[
            styles.card,
            {
              backgroundColor: palette.surface,
              borderRadius: radius.lg,
              borderColor: palette.border,
              opacity,
              padding: spacing.lg,
              gap: spacing.sm,
            },
          ]}
        >
          <View style={[styles.title, { backgroundColor: palette.border, borderRadius: radius.sm }]} />
          <View style={[styles.line, { backgroundColor: palette.border, borderRadius: radius.sm }]} />
          <View style={[styles.shortLine, { backgroundColor: palette.border, borderRadius: radius.sm }]} />
        </Animated.View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 112,
    borderWidth: 1,
  },
  title: {
    width: '55%',
    height: 16,
  },
  line: {
    width: '82%',
    height: 12,
  },
  shortLine: {
    width: '38%',
    height: 12,
  },
});
