import { zodResolver } from '@hookform/resolvers/zod';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useRef, useState, type ComponentRef } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { useAppDispatch } from '@/app/hooks';
import { useLoginMutation, useRegisterMutation } from '@/features/auth/authApi';
import { setUser } from '@/features/auth/authSlice';
import {
  loginSchema,
  registerSchema,
  type LoginFormValues,
  type RegisterFormValues,
} from '@/features/auth/schemas';
import { saveToken } from '@/features/auth/secureToken';
import { Button } from '@/shared/components/Button';
import { Icon } from '@/shared/components/Icon';
import { Screen } from '@/shared/components/Screen';
import { TextField } from '@/shared/components/TextField';
import { useTheme } from '@/shared/theme';
import type { AuthStackParamList, AuthStackScreenProps } from './types';

const Stack = createNativeStackNavigator<AuthStackParamList>();

export function LoginScreen({ navigation }: AuthStackScreenProps<'Login'>) {
  const { palette, typography, spacing } = useTheme();
  const dispatch = useAppDispatch();
  const passwordRef = useRef<ComponentRef<typeof TextInput>>(null);
  const [login, { isLoading }] = useLoginMutation();
  const [formError, setFormError] = useState('');
  const { control, handleSubmit } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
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
      if (
        typeof error === 'object' &&
        error !== null &&
        'status' in error &&
        error.status === 'FETCH_ERROR'
      ) {
        setFormError('No internet connection');
      } else {
        setFormError('Invalid username or password');
      }
    }
  };

  return (
    <Screen>
      <KeyboardAvoidingView
        style={styles.keyboardAvoiding}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[
            styles.loginContainer,
            { paddingHorizontal: spacing.lg },
          ]}
        >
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
                  onSubmitEditing={() => passwordRef.current?.focus()}
                  error={fieldState.error?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="password"
              render={({ field, fieldState }) => (
                <TextField
                  ref={(input) => {
                    field.ref(input);
                    passwordRef.current = input;
                  }}
                  value={field.value}
                  onChangeText={field.onChange}
                  onBlur={field.onBlur}
                  placeholder="Password"
                  leftIcon="lock"
                  secureTextEntry
                  autoCapitalize="none"
                  returnKeyType="done"
                  onSubmitEditing={() => {
                    void handleSubmit(onSubmit)();
                  }}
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
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

function RegisterScreen({ navigation }: AuthStackScreenProps<'Register'>) {
  const { palette, typography, spacing } = useTheme();
  const usernameRef = useRef<ComponentRef<typeof TextInput>>(null);
  const emailRef = useRef<ComponentRef<typeof TextInput>>(null);
  const passwordRef = useRef<ComponentRef<typeof TextInput>>(null);
  const confirmPasswordRef = useRef<ComponentRef<typeof TextInput>>(null);
  const [register, { isLoading }] = useRegisterMutation();
  const [formError, setFormError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const { control, handleSubmit } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: '',
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (values: RegisterFormValues) => {
    setFormError('');
    setSuccessMessage('');

    const nameParts = values.fullName.trim().split(/\s+/);
    const firstName = nameParts[0] ?? '';
    const lastName = nameParts.slice(1).join(' ');

    try {
      await register({
        firstName,
        lastName,
        username: values.username,
        email: values.email,
        password: values.password,
      }).unwrap();

      // DummyJSON only simulates user creation; the new account cannot sign in.
      setSuccessMessage('Account created. Please sign in.');
      navigation.navigate('Login');
    } catch (error) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'status' in error &&
        error.status === 'FETCH_ERROR'
      ) {
        setFormError('No internet connection');
      } else {
        setFormError('Could not create account');
      }
    }
  };

  return (
    <Screen>
      <KeyboardAvoidingView
        style={styles.keyboardAvoiding}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[
            styles.registerContainer,
            { paddingHorizontal: spacing.lg },
          ]}
        >
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Back"
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Icon name="arrow-left" size={24} color={palette.text} />
          </Pressable>

          <View style={styles.registerHeader}>
            <Text style={[typography.title, { color: palette.text }]}>Join the squad</Text>
            <Text style={[typography.body, { color: palette.muted }]}>
              Start your collection today!
            </Text>
          </View>

          <View style={styles.form}>
            <Controller
              control={control}
              name="fullName"
              render={({ field, fieldState }) => (
                <TextField
                  ref={field.ref}
                  value={field.value}
                  onChangeText={field.onChange}
                  onBlur={field.onBlur}
                  placeholder="Full name"
                  leftIcon="user"
                  returnKeyType="next"
                  onSubmitEditing={() => usernameRef.current?.focus()}
                  error={fieldState.error?.message}
                />
              )}
            />
            <Controller
              control={control}
              name="username"
              render={({ field, fieldState }) => (
                <TextField
                  ref={(input) => {
                    field.ref(input);
                    usernameRef.current = input;
                  }}
                  value={field.value}
                  onChangeText={field.onChange}
                  onBlur={field.onBlur}
                  placeholder="Username"
                  leftIcon="at-sign"
                  autoCapitalize="none"
                  returnKeyType="next"
                  onSubmitEditing={() => emailRef.current?.focus()}
                  error={fieldState.error?.message}
                />
              )}
            />
            <Controller
              control={control}
              name="email"
              render={({ field, fieldState }) => (
                <TextField
                  ref={(input) => {
                    field.ref(input);
                    emailRef.current = input;
                  }}
                  value={field.value}
                  onChangeText={field.onChange}
                  onBlur={field.onBlur}
                  placeholder="Email"
                  leftIcon="mail"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  returnKeyType="next"
                  onSubmitEditing={() => passwordRef.current?.focus()}
                  error={fieldState.error?.message}
                />
              )}
            />
            <Controller
              control={control}
              name="password"
              render={({ field, fieldState }) => (
                <TextField
                  ref={(input) => {
                    field.ref(input);
                    passwordRef.current = input;
                  }}
                  value={field.value}
                  onChangeText={field.onChange}
                  onBlur={field.onBlur}
                  placeholder="Password"
                  leftIcon="lock"
                  secureTextEntry
                  autoCapitalize="none"
                  returnKeyType="next"
                  onSubmitEditing={() => confirmPasswordRef.current?.focus()}
                  error={fieldState.error?.message}
                />
              )}
            />
            <Controller
              control={control}
              name="confirmPassword"
              render={({ field, fieldState }) => (
                <TextField
                  ref={(input) => {
                    field.ref(input);
                    confirmPasswordRef.current = input;
                  }}
                  value={field.value}
                  onChangeText={field.onChange}
                  onBlur={field.onBlur}
                  placeholder="Confirm password"
                  leftIcon="lock"
                  secureTextEntry
                  autoCapitalize="none"
                  returnKeyType="done"
                  onSubmitEditing={() => {
                    void handleSubmit(onSubmit)();
                  }}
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
              {successMessage ? (
                <Text style={[typography.caption, { color: palette.accent }]}>
                  {successMessage}
                </Text>
              ) : null}
            </View>

            <Button
              label="Create account"
              onPress={handleSubmit(onSubmit)}
              loading={isLoading}
            />
          </View>

          <Pressable
            accessibilityRole="link"
            onPress={() => navigation.navigate('Login')}
            style={styles.createAccount}
          >
            <Text style={[typography.button, styles.link, { color: palette.text }]}>
              Back to login
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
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
  keyboardAvoiding: {
    flex: 1,
  },
  loginContainer: {
    flexGrow: 1,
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
  registerContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  backButton: {
    width: 48,
    height: 48,
    justifyContent: 'center',
  },
  registerHeader: {
    alignItems: 'center',
    gap: 4,
    marginBottom: 20,
  },
});
