import { describe, expect, test } from '@jest/globals';

import { loginSchema, registerSchema } from '@/features/auth/schemas';

describe('authentication schemas', () => {
  test('valid login passes', () => {
    const result = loginSchema.safeParse({
      username: 'player1',
      password: 'secret123',
    });

    expect(result.success).toBe(true);
  });

  test('short password fails with the exact message', () => {
    const result = loginSchema.safeParse({
      username: 'player1',
      password: '123',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues).toContainEqual(
        expect.objectContaining({
          message: 'Password must be at least 6 characters',
        }),
      );
    }
  });

  test('empty username fails', () => {
    const result = loginSchema.safeParse({
      username: '',
      password: 'secret123',
    });

    expect(result.success).toBe(false);
  });

  test('valid register passes', () => {
    const result = registerSchema.safeParse({
      fullName: 'Alex Player',
      username: 'alexplayer',
      email: 'alex@example.com',
      password: 'secret123',
      confirmPassword: 'secret123',
    });

    expect(result.success).toBe(true);
  });

  test('invalid email fails with the exact message', () => {
    const result = registerSchema.safeParse({
      fullName: 'Alex Player',
      username: 'alexplayer',
      email: 'not-an-email',
      password: 'secret123',
      confirmPassword: 'secret123',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues).toContainEqual(
        expect.objectContaining({
          message: 'Enter a valid email address',
        }),
      );
    }
  });

  test('mismatched passwords fail on the confirmPassword path', () => {
    const result = registerSchema.safeParse({
      fullName: 'Alex Player',
      username: 'alexplayer',
      email: 'alex@example.com',
      password: 'secret123',
      confirmPassword: 'different123',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues).toContainEqual(
        expect.objectContaining({
          message: 'Passwords do not match',
          path: ['confirmPassword'],
        }),
      );
    }
  });
});
