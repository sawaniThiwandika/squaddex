import { Feather } from '@expo/vector-icons';

import { useTheme } from '../theme';

export type FeatherIconName = keyof typeof Feather.glyphMap;

type IconProps = {
  name: FeatherIconName;
  size?: number;
  color?: string;
};

export function Icon({ name, size = 24, color }: IconProps) {
  const { palette } = useTheme();

  return <Feather name={name} size={size} color={color ?? palette.text} />;
}
