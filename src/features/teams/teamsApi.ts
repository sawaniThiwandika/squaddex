import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { mapTeam } from './mapTeam';
import type { RawTeam, Team } from './types';

type TeamsResponse = {
  teams: RawTeam[] | null;
};

type TeamLookupResponse = {
  teams: RawTeam[] | null;
};

export const teamsApi = createApi({
  reducerPath: 'teamsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://www.thesportsdb.com/api/v1/json/123/',
  }),
  keepUnusedDataFor: 300,
  endpoints: (builder) => ({
    getTeamsByLeague: builder.query<Team[], string>({
      async queryFn(leagueName, _api, _extra, baseQuery) {
        const encodedLeague = encodeURIComponent(leagueName);
        const response = await baseQuery(
          `search_all_teams.php?l=${encodedLeague}`,
        );

        if (response.error) {
          return { error: response.error };
        }

        const data = response.data as TeamsResponse;
        return {
          data: (data.teams ?? []).map(mapTeam),
        };
      },
    }),
    getTeamById: builder.query<Team | null, string>({
      async queryFn(teamId, _api, _extra, baseQuery) {
        const response = await baseQuery(
          `lookupteam.php?id=${encodeURIComponent(teamId)}`,
        );

        if (response.error) {
          return { error: response.error };
        }

        const data = response.data as TeamLookupResponse;
        const rawTeam = data.teams?.[0] ?? null;
        return {
          data: rawTeam ? mapTeam(rawTeam) : null,
        };
      },
    }),
  }),
});

export const { useGetTeamsByLeagueQuery, useGetTeamByIdQuery } = teamsApi;
