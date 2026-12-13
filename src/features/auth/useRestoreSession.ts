import { useEffect, useRef } from 'react';

import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { authApi } from './authApi';
import { clearSession, setStatus, setUser } from './authSlice';
import { deleteToken, getToken } from './secureToken';

export function useRestoreSession() {
  const dispatch = useAppDispatch();
  const persistedUser = useAppSelector((state) => state.auth.user);
  const persistedUserRef = useRef(persistedUser);

  useEffect(() => {
    let cancelled = false;

    async function restore() {
      dispatch(setStatus('checking'));

      const token = await getToken();
      if (cancelled) return;

      if (!token) {
        dispatch(clearSession());
        return;
      }

      if (persistedUserRef.current) {
        dispatch(setUser(persistedUserRef.current));
      }

      try {
        const profile = await dispatch(authApi.endpoints.getMe.initiate(token)).unwrap();
        if (cancelled) return;

        dispatch(
          setUser({
            id: profile.id,
            firstName: profile.firstName,
            lastName: profile.lastName,
            email: profile.email,
            image: profile.image,
          }),
        );
      } catch (error) {
        if (cancelled) return;

        if (
          typeof error === 'object' &&
          error !== null &&
          'status' in error &&
          error.status === 401
        ) {
          await deleteToken();
          dispatch(clearSession());
        } else if (!persistedUserRef.current) {
          dispatch(setStatus('unauthenticated'));
        }
      }
    }

    void restore();
    return () => {
      cancelled = true;
    };
  }, [dispatch]);
}
