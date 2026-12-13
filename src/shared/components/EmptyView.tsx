import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '../theme';
import { Button } from './Button';
import { Icon, type FeatherIconName } from './Icon';

export type EmptyViewProps = {
  icon: FeatherIconName;
  title: string;
  subtitle: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function EmptyView({
  icon,
  title,
  subtitle,
  actionLabel,
  onAction,
}: EmptyViewProps) {
  const { palette, spacing, typography } = useTheme();

  return (
    <View style={[styles.container, { padding: spacing.xl, gap: spacing.md }]}>
      <Icon name={icon} size={48} color={palette.accent} />
      <Text style={[typography.title, styles.text, { color: palette.text }]}>
        {title}
      </Text>
      <Text style={[typography.body, styles.text, { color: palette.muted }]}>
        {subtitle}
      </Text>
      {actionLabel && onAction ? (
        <View style={styles.button}>
          <Button label={actionLabel} onPress={onAction} iconName="plus" />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    textAlign: 'center',
  },
  button: {
    width: '100%',
  },
});
