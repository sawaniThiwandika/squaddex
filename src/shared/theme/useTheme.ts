import { useColorScheme } from 'react-native';
import { darkPalette, lightPalette } from './colors';
import { radius, spacing } from './tokens';
import { typography } from './typography';

export function useTheme() {
  const colorScheme = useColorScheme();
  const palette = colorScheme === 'light' ? lightPalette : darkPalette;

  return {
    palette,
    spacing,
    radius,
    typography,
  };
}
