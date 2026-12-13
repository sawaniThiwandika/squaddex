import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/shared/components/Screen';
import { useTheme } from '@/shared/theme';
import type { AuthStackParamList, AuthStackScreenProps } from './types';

const Stack = createNativeStackNavigator<AuthStackParamList>();

function LoginScreen({}: AuthStackScreenProps<'Login'>) {
  const { palette, typography, spacing } = useTheme();

  return (
    <Screen>
      <View style={[styles.placeholder, { padding: spacing.lg }]}>
        <Text style={[typography.title, { color: palette.text }]}>Login</Text>
      </View>
    </Screen>
  );
}

function RegisterScreen({}: AuthStackScreenProps<'Register'>) {
  const { palette, typography, spacing } = useTheme();

  return (
    <Screen>
      <View style={[styles.placeholder, { padding: spacing.lg }]}>
        <Text style={[typography.title, { color: palette.text }]}>Register</Text>
      </View>
    </Screen>
  );
}

export function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
