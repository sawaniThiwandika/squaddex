import { useSelector } from 'react-redux';

import { selectThemeMode } from '@/features/settings/themeSlice';
import { darkPalette, lightPalette } from './colors';
import { radius, spacing } from './tokens';
import { typography } from './typography';

export function useTheme() {
  const mode = useSelector(selectThemeMode);
  const palette = mode === 'light' ? lightPalette : darkPalette;

  return {
    palette,
    spacing,
    radius,
    typography,
  };
}
