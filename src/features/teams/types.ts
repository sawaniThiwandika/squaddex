export type RawTeam = {
  idTeam: string | null;
  strTeam: string | null;
  intFormedYear: string | null;
  strLeague: string | null;
  strStadium: string | null;
  strCountry: string | null;
  strDescriptionEN: string | null;
  strBadge: string | null;
  strFanart1?: string | null;
  strFanart2?: string | null;
  strFanart3?: string | null;
  strFanart4?: string | null;
  strBanner?: string | null;
  strStadiumThumb?: string | null;
};

export type Team = {
  id: string;
  name: string;
  badge: string;
  banner: string | null;
  stadium: string;
  country: string;
  league: string;
  foundedYear: number | null;
  description: string;
};
