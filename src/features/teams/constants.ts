import type { FeatherIconName } from '@/shared/components/Icon';

export type League = {
  label: string;
  apiName: string;
  iconName: FeatherIconName;
};

export const LEAGUES: League[] = [
  {
    label: 'Premier League',
    apiName: 'English Premier League',
    iconName: 'award',
  },
  {
    label: 'La Liga',
    apiName: 'Spanish La Liga',
    iconName: 'sun',
  },
  {
    label: 'Bundesliga',
    apiName: 'German Bundesliga',
    iconName: 'shield',
  },
  {
    label: 'Serie A',
    apiName: 'Italian Serie A',
    iconName: 'star',
  },
];
