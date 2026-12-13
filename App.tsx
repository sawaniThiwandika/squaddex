import { BarlowCondensed_600SemiBold } from '@expo-google-fonts/barlow-condensed/600SemiBold';
import { BarlowCondensed_700Bold } from '@expo-google-fonts/barlow-condensed/700Bold';
import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { useSelector } from 'react-redux';
import { useTheme } from '@/shared/theme';
import { persistor, store } from '@/app/store';
import { RootNavigator } from '@/navigation/RootNavigator';
import { selectThemeMode } from '@/features/settings/themeSlice';

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    BarlowCondensed_600SemiBold,
    BarlowCondensed_700Bold,
    Inter_400Regular,
    Inter_600SemiBold,
  });

  if (fontError) {
    throw fontError;
  }

  return (
    <Provider store={store}>
      <PersistGate persistor={persistor} loading={null}>
        <AppContent fontsLoaded={fontsLoaded} />
      </PersistGate>
    </Provider>
  );
}

function AppContent({ fontsLoaded }: { fontsLoaded: boolean }) {
  const { palette } = useTheme();
  const mode = useSelector(selectThemeMode);

  return (
    <SafeAreaProvider>
      {fontsLoaded ? (
        <RootNavigator />
      ) : (
        <View style={[styles.container, { backgroundColor: palette.background }]}>
          <ActivityIndicator color={palette.accent} size="large" />
        </View>
      )}
      <StatusBar style={mode === 'light' ? 'dark' : 'light'} />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
