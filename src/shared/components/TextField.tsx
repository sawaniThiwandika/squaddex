import { forwardRef, useState, type ComponentRef } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';

import { useTheme } from '../theme';
import { Icon, type FeatherIconName } from './Icon';

export type TextFieldProps = {
  value: string;
  onChangeText: (text: string) => void;
  onBlur?: TextInputProps['onBlur'];
  placeholder?: string;
  leftIcon?: FeatherIconName;
  secureTextEntry?: boolean;
  error?: string;
  keyboardType?: TextInputProps['keyboardType'];
  autoCapitalize?: TextInputProps['autoCapitalize'];
  returnKeyType?: TextInputProps['returnKeyType'];
  onSubmitEditing?: TextInputProps['onSubmitEditing'];
};

export const TextField = forwardRef<ComponentRef<typeof TextInput>, TextFieldProps>(
  (
    {
      value,
      onChangeText,
      onBlur,
      placeholder,
      leftIcon,
      secureTextEntry = false,
      error,
      keyboardType,
      autoCapitalize,
      returnKeyType,
      onSubmitEditing,
    },
    ref,
  ) => {
    const { palette, typography } = useTheme();
    const [isSecure, setIsSecure] = useState(secureTextEntry);

    return (
      <View>
        <View
          style={[
            styles.field,
            {
              borderColor: error ? palette.error : palette.border,
              backgroundColor: palette.surface,
            },
          ]}
        >
          {leftIcon ? (
            <View style={styles.leftIcon}>
              <Icon name={leftIcon} size={20} color={palette.muted} />
            </View>
          ) : null}

          <TextInput
            ref={ref}
            value={value}
            onChangeText={onChangeText}
            onBlur={onBlur}
            placeholder={placeholder}
            placeholderTextColor={palette.muted}
            secureTextEntry={isSecure}
            keyboardType={keyboardType}
            autoCapitalize={autoCapitalize}
            returnKeyType={returnKeyType}
            onSubmitEditing={onSubmitEditing}
            style={[styles.input, typography.body, { color: palette.text }]}
          />

          {secureTextEntry ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={isSecure ? 'Show password' : 'Hide password'}
              accessibilityState={{ selected: isSecure }}
              onPress={() => setIsSecure((visible) => !visible)}
              style={({ pressed }) => [
                styles.toggle,
                { opacity: pressed ? 0.7 : 1 },
              ]}
            >
              <Icon
                name={isSecure ? 'eye' : 'eye-off'}
                size={20}
                color={palette.muted}
              />
            </Pressable>
          ) : null}
        </View>

        {error ? (
          <View style={styles.errorRow}>
            <Icon name="alert-circle" size={16} color={palette.error} />
            <Text style={[typography.caption, styles.errorText, { color: palette.error }]}>
              {error}
            </Text>
          </View>
        ) : null}
      </View>
    );
  },
);

TextField.displayName = 'TextField';

const styles = StyleSheet.create({
  field: {
    minHeight: 52,
    borderWidth: 1,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  leftIcon: {
    width: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    minHeight: 52,
    paddingHorizontal: 16,
  },
  toggle: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 6,
  },
  errorText: {
    flexShrink: 1,
  },
});
