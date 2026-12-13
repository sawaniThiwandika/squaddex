import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export interface LoginResponse {
  accessToken: string;
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
}

export interface RegisterResponse {
  id: number;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  password: string;
  image?: string;
}

export interface LoginRequest {
  username: string;
  password: string;
  expiresInMins: number;
}

export interface RegisterRequest {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  password: string;
}

export interface GetMeResponse {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
}

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://dummyjson.com',
  }),
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, Omit<LoginRequest, 'expiresInMins'>>({
      query: ({ username, password }) => ({
        url: '/auth/login',
        method: 'POST',
        body: {
          username,
          password,
          expiresInMins: 60,
        },
      }),
    }),
    getMe: builder.query<GetMeResponse, string>({
      query: (token) => ({
        url: '/auth/me',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
    }),
    register: builder.mutation<RegisterResponse, RegisterRequest>({
      query: (body) => ({
        url: '/users/add',
        method: 'POST',
        body,
      }),
    }),
  }),
});

export const { useLoginMutation, useGetMeQuery, useRegisterMutation } = authApi;
