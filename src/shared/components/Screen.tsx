import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import type { PropsWithChildren } from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';

import { useTheme } from '../theme';
import { selectThemeMode } from '@/features/settings/themeSlice';

export type ScreenProps = PropsWithChildren<{
  scroll?: boolean;
  style?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
}>;

export function Screen({
  children,
  scroll = false,
  style,
  contentContainerStyle,
}: ScreenProps) {
  const { palette } = useTheme();
  const mode = useSelector(selectThemeMode);

  const content = scroll ? (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[styles.scrollContent, contentContainerStyle]}
      keyboardShouldPersistTaps="handled"
    >
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.content, contentContainerStyle]}>{children}</View>
  );

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: palette.background }, style]}>
      <StatusBar style={mode === 'light' ? 'dark' : 'light'} />

      <LinearGradient
        pointerEvents="none"
        colors={[palette.accent, 'transparent']}
        start={{ x: 0, y: 1 }}
        end={{ x: 1, y: 0 }}
        style={[styles.glow, styles.bottomLeft, { opacity: 0.12 }]}
      />
      <LinearGradient
        pointerEvents="none"
        colors={[palette.accent, 'transparent']}
        start={{ x: 1, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={[styles.glow, styles.topRight, { opacity: 0.12 }]}
      />

      {content}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  glow: {
    position: 'absolute',
    width: 240,
    height: 240,
  },
  bottomLeft: {
    bottom: -120,
    left: -120,
  },
  topRight: {
    top: -120,
    right: -120,
  },
});
