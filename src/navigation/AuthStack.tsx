import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useAppDispatch } from '@/app/hooks';
import { useLoginMutation } from '@/features/auth/authApi';
import { setUser } from '@/features/auth/authSlice';
import { loginSchema, type LoginFormValues } from '@/features/auth/schemas';
import { saveToken } from '@/features/auth/secureToken';
import { Button } from '@/shared/components/Button';
import { Icon } from '@/shared/components/Icon';
import { Screen } from '@/shared/components/Screen';
import { TextField } from '@/shared/components/TextField';
import { useTheme } from '@/shared/theme';
import type { AuthStackParamList, AuthStackScreenProps } from './types';

const Stack = createNativeStackNavigator<AuthStackParamList>();

function LoginScreen({ navigation }: AuthStackScreenProps<'Login'>) {
  const { palette, typography, spacing } = useTheme();
  const dispatch = useAppDispatch();
  const [login, { isLoading }] = useLoginMutation();
  const [formError, setFormError] = useState('');
  const { control, handleSubmit } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  });

  const onSubmit = async (values: LoginFormValues) => {
    setFormError('');

    try {
      const result = await login(values).unwrap();
      await saveToken(result.accessToken);
      dispatch(
        setUser({
          id: result.id,
          firstName: result.firstName,
          lastName: result.lastName,
          email: result.email,
          image: result.image,
        }),
      );
    } catch (error) {
      if (typeof error === 'object' && error !== null && 'status' in error) {
        if (error.status === 'FETCH_ERROR') {
          setFormError('No internet connection');
        } else {
          setFormError('Invalid username or password');
        }
      } else {
        setFormError('Invalid username or password');
      }
    }
  };

  return (
    <Screen>
      <View style={[styles.loginContainer, { paddingHorizontal: spacing.lg }]}>
        <View style={styles.brand}>
          <Text style={[typography.title, styles.wordmark]}>
            <Text style={{ color: palette.text }}>Squad</Text>
            <Text style={{ color: palette.accent }}>Dex</Text>
          </Text>
          <Icon name="shield" size={64} color={palette.accent} />
          <Text style={[typography.subtitle, { color: palette.muted }]}>
            Collect every club
          </Text>
        </View>

        <View style={styles.form}>
          <Controller
            control={control}
            name="username"
            render={({ field, fieldState }) => (
              <TextField
                ref={field.ref}
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                placeholder="Username"
                leftIcon="user"
                autoCapitalize="none"
                returnKeyType="next"
                error={fieldState.error?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="password"
            render={({ field, fieldState }) => (
              <TextField
                ref={field.ref}
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                placeholder="Password"
                leftIcon="lock"
                secureTextEntry
                autoCapitalize="none"
                returnKeyType="done"
                error={fieldState.error?.message}
              />
            )}
          />

          <View style={styles.formError}>
            {formError ? (
              <View style={styles.errorRow}>
                <Icon name="alert-circle" size={16} color={palette.error} />
                <Text style={[typography.caption, { color: palette.error }]}>
                  {formError}
                </Text>
              </View>
            ) : null}
          </View>

          <Button
            label="Sign in"
            onPress={handleSubmit(onSubmit)}
            loading={isLoading}
            iconName="arrow-right"
            iconPosition="right"
          />
        </View>

        <Pressable
          accessibilityRole="link"
          onPress={() => navigation.navigate('Register')}
          style={styles.createAccount}
        >
          <Text style={[typography.button, styles.link, { color: palette.text }]}>
            Create account
          </Text>
        </Pressable>
      </View>
    </Screen>
  );
}

function RegisterScreen({}: AuthStackScreenProps<'Register'>) {
  const { palette, typography, spacing } = useTheme();

  return (
    <Screen>
      <View style={[styles.placeholder, { padding: spacing.lg }]}>
        <Text style={[typography.title, { color: palette.text }]}>Register</Text>
      </View>
    </Screen>
  );
}

export function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  brand: {
    alignItems: 'center',
    gap: 8,
    marginBottom: 32,
  },
  wordmark: {
    textAlign: 'center',
  },
  form: {
    gap: 12,
  },
  formError: {
    minHeight: 24,
    justifyContent: 'center',
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  createAccount: {
    alignSelf: 'center',
    marginTop: 20,
  },
  link: {
    textDecorationLine: 'underline',
  },
});
