import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/shared/components/Icon';
import { Screen } from '@/shared/components/Screen';
import { useTheme } from '@/shared/theme';
import { HomeStack } from './HomeStack';
import type { MainTabParamList, MainTabScreenProps } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

function SquadScreen({}: MainTabScreenProps<'Squad'>) {
  const { palette, typography } = useTheme();

  return (
    <Screen>
      <View style={styles.placeholder}>
        <Text style={[typography.title, { color: palette.text }]}>Squad</Text>
      </View>
    </Screen>
  );
}

function ProfileScreen({}: MainTabScreenProps<'Profile'>) {
  const { palette, typography } = useTheme();

  return (
    <Screen>
      <View style={styles.placeholder}>
        <Text style={[typography.title, { color: palette.text }]}>Profile</Text>
      </View>
    </Screen>
  );
}

export function MainTabs() {
  const { palette, typography } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: palette.accent,
        tabBarInactiveTintColor: palette.muted,
        tabBarStyle: {
          minHeight: 56,
          height: 56,
          backgroundColor: palette.surface,
          borderTopColor: palette.border,
        },
        tabBarLabelStyle: {
          fontFamily: typography.button.fontFamily,
          fontSize: 12,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeStack}
        options={{
          tabBarIcon: ({ color, size }) => <Icon name="home" size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="Squad"
        component={SquadScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Icon name="users" size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Icon name="user" size={size} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
