import { ActivityIndicator, Pressable, StyleSheet, Text, View, type PressableStateCallbackType } from 'react-native';

import { shadows, useTheme } from '../theme';
import { Icon, type FeatherIconName } from './Icon';

export type ButtonVariant = 'primary' | 'outline' | 'danger';
export type IconPosition = 'left' | 'right';

export type ButtonProps = {
  label: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: ButtonVariant;
  iconName?: FeatherIconName;
  iconPosition?: IconPosition;
};

export function Button({
  label,
  onPress,
  loading = false,
  disabled = false,
  variant = 'primary',
  iconName,
  iconPosition = 'left',
}: ButtonProps) {
  const { palette, typography } = useTheme();
  const isDisabled = disabled || loading;

  const variantStyle = (() => {
    switch (variant) {
      case 'outline':
        return {
          backgroundColor: 'transparent',
          borderColor: palette.accent,
          color: palette.text,
        };
      case 'danger':
        return {
          backgroundColor: palette.error,
          borderColor: palette.error,
          color: '#FFFFFF',
        };
      default:
        return {
          backgroundColor: palette.accent,
          borderColor: palette.accent,
          color: '#0B1220',
          ...shadows.glow,
        };
    }
  })();

  const getOpacity = (pressed: boolean) => {
    if (isDisabled) return 0.5;
    if (pressed) return 0.8;
    return 1;
  };

  const content = loading ? (
    <ActivityIndicator
      accessibilityLabel="Loading"
      size="small"
      color={variantStyle.color}
    />
  ) : (
    <View style={styles.content}>
      {iconName && iconPosition === 'left' ? (
        <Icon name={iconName} size={20} color={variantStyle.color} />
      ) : null}
      <Text style={[typography.button, styles.label, { color: variantStyle.color }]}>
        {label}
      </Text>
      {iconName && iconPosition === 'right' ? (
        <Icon name={iconName} size={20} color={variantStyle.color} />
      ) : null}
    </View>
  );

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed }: PressableStateCallbackType) => [
        styles.button,
        variantStyle,
        { opacity: getOpacity(pressed) },
      ]}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  label: {
    textAlign: 'center',
  },
});
