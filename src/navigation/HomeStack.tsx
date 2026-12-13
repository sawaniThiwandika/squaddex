import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/shared/components/Screen';
import { useTheme } from '@/shared/theme';
import type { HomeStackParamList, HomeStackScreenProps } from './types';

const Stack = createNativeStackNavigator<HomeStackParamList>();

function TeamListScreen({}: HomeStackScreenProps<'TeamList'>) {
  const { palette, typography } = useTheme();

  return (
    <Screen>
      <View style={styles.placeholder}>
        <Text style={[typography.title, { color: palette.text }]}>Teams</Text>
      </View>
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
});
