import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useAppSelector } from '@/app/hooks';
import { useRestoreSession } from '@/features/auth/useRestoreSession';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useTheme } from '@/shared/theme';
import { AuthStack } from './AuthStack';
import { MainTabs } from './MainTabs';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export function RootNavigator() {
  useRestoreSession();
  const { user, status } = useAppSelector((state) => state.auth);
  const { palette } = useTheme();

  if (status === 'idle' || status === 'checking') {
    return (
      <View style={[styles.splash, { backgroundColor: palette.background }]}>
        <ActivityIndicator size="large" color={palette.accent} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <Stack.Screen name="Main" component={MainTabs} />
        ) : (
          <Stack.Screen name="Auth" component={AuthStack} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
