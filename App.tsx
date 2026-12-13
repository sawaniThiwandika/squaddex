import { BarlowCondensed_600SemiBold } from '@expo-google-fonts/barlow-condensed/600SemiBold';
import { BarlowCondensed_700Bold } from '@expo-google-fonts/barlow-condensed/700Bold';
import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { useTheme } from '@/shared/theme';
import { store } from '@/app/store';

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    BarlowCondensed_600SemiBold,
    BarlowCondensed_700Bold,
    Inter_400Regular,
    Inter_600SemiBold,
  });
  const { palette, typography } = useTheme();

  if (fontError) {
    throw fontError;
  }

  if (!fontsLoaded) {
    return (
      <Provider store={store}>
        <SafeAreaProvider>
          <View style={[styles.container, { backgroundColor: palette.background }]}>
            <ActivityIndicator color={palette.accent} size="large" />
            <StatusBar style="auto" />
          </View>
        </SafeAreaProvider>
      </Provider>
    );
  }

  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <View style={[styles.container, { backgroundColor: palette.background }]}>
          <Text style={[typography.body, { color: palette.text }]}>hello</Text>
          <StatusBar style="auto" />
        </View>
      </SafeAreaProvider>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
