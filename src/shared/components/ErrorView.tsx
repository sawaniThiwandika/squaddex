import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '../theme';
import { Button } from './Button';
import { Icon } from './Icon';

export type ErrorViewProps = {
  message?: string;
  onRetry: () => void;
};

export function ErrorView({ message, onRetry }: ErrorViewProps) {
  const { palette, spacing, typography } = useTheme();

  return (
    <View style={[styles.container, { padding: spacing.xl, gap: spacing.md }]}>
      <Icon name="cloud-off" size={48} color={palette.error} />
      <Text style={[typography.title, styles.text, { color: palette.text }]}>
        Could not load teams
      </Text>
      {message ? (
        <Text style={[typography.body, styles.text, { color: palette.muted }]}>
          {message}
        </Text>
      ) : null}
      <View style={styles.button}>
        <Button label="Retry" onPress={onRetry} variant="outline" iconName="refresh-cw" />
      </View>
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
