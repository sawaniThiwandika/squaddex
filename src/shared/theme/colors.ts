export type Palette = {
  background: string;
  surface: string;
  accent: string;
  text: string;
  muted: string;
  error: string;
  warning: string;
  border: string;
};

export const darkPalette: Palette = {
  background: '#0B1220',
  surface: '#141E33',
  accent: '#C6FF3D',
  text: '#F4F1EA',
  muted: '#8A97B0',
  error: '#FF6B5E',
  warning: '#FFB020',
  border: '#22304D',
};

export const lightPalette: Palette = {
  background: '#F4F1EA',
  surface: '#FFFFFF',
  accent: '#7BB800',
  text: '#0B1220',
  muted: '#5A6478',
  error: '#D64545',
  warning: '#E59A00',
  border: '#D9DEE8',
};
