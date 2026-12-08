export const C = {
  deep: '#0B3D33',
  accent: '#F5B83D',
  ok: '#0B6E5A',
  bg: '#F4F6F3',
  card: '#FFFFFF',
  ink: '#10231E',
  mute: '#5B6B66',
  line: '#E2E8E5',
  soft: '#E3F1EC',
  bad: '#B3261E',
  sub: '#B9D9CF',
};

export const PLACES = [
  'Brampton — Bramalea GO',
  'Brampton — Shoppers World',
  'Brampton — Mount Pleasant GO',
  'Mississauga — Square One',
  'Toronto — Union Station',
  'Toronto — York University',
  'Toronto — Yorkdale',
  'Toronto — Pearson Airport',
];

// Date du jour au format AAAA-MM-JJ, en heure locale.
export const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
