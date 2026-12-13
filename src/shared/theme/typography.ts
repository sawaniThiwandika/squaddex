import type { TextStyle } from 'react-native';
import { fontSize } from './tokens';

export const typography = {
  display: {
    fontFamily: 'BarlowCondensed_700Bold',
    fontSize: fontSize.display,
    lineHeight: 40,
  },
  title: {
    fontFamily: 'BarlowCondensed_700Bold',
    fontSize: fontSize.xl,
    lineHeight: 32,
  },
  subtitle: {
    fontFamily: 'BarlowCondensed_600SemiBold',
    fontSize: fontSize.lg,
    lineHeight: 24,
  },
  body: {
    fontFamily: 'Inter_400Regular',
    fontSize: fontSize.md,
    lineHeight: 24,
  },
  caption: {
    fontFamily: 'Inter_400Regular',
    fontSize: fontSize.xs,
    lineHeight: 16,
  },
  button: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: fontSize.sm,
    lineHeight: 20,
  },
} satisfies Record<'display' | 'title' | 'subtitle' | 'body' | 'caption' | 'button', TextStyle>;
