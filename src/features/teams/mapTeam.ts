import type { RawTeam, Team } from './types';

function cleanString(value: string | null | undefined): string {
  return value?.trim() ?? '';
}

export function mapTeam(raw: RawTeam): Team {
  const banner =
    [
      raw.strFanart1,
      raw.strFanart2,
      raw.strFanart3,
      raw.strFanart4,
      raw.strBanner,
      raw.strStadiumThumb,
    ]
      .map(cleanString)
      .find((value) => value.length > 0) ?? null;

  const foundedYearText = cleanString(raw.intFormedYear);
  const parsedYear = foundedYearText ? Number.parseInt(foundedYearText, 10) : Number.NaN;

  return {
    id: cleanString(raw.idTeam),
    name: cleanString(raw.strTeam),
    badge: cleanString(raw.strBadge),
    banner,
    stadium: cleanString(raw.strStadium),
    country: cleanString(raw.strCountry),
    league: cleanString(raw.strLeague),
    foundedYear: Number.isFinite(parsedYear) ? parsedYear : null,
    description: cleanString(raw.strDescriptionEN),
  };
}
