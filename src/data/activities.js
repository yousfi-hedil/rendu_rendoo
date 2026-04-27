export const categoryConfig = {
  Sea: {
    gradient: 'from-sky-400 to-cyan-600',
    badgeBg: 'bg-sky-500/90',
    emoji: '🏄‍♂️',
    label: 'Sea',
  },
  'Team Building': {
    gradient: 'from-violet-500 to-purple-700',
    badgeBg: 'bg-violet-600/90',
    emoji: '🎮',
    label: 'Team Building',
  },
  'Ride/Roulez': {
    gradient: 'from-emerald-400 to-teal-600',
    badgeBg: 'bg-emerald-500/90',
    emoji: '🚴',
    label: 'Ride / Roulez',
  },
  Golf: {
    gradient: 'from-lime-400 to-green-600',
    badgeBg: 'bg-green-600/90',
    emoji: '⛳',
    label: 'Golf',
  },
  Tennis: {
    gradient: 'from-yellow-400 to-amber-600',
    badgeBg: 'bg-amber-500/90',
    emoji: '🎾',
    label: 'Tennis',
  },
  Padel: {
    gradient: 'from-blue-500 to-indigo-700',
    badgeBg: 'bg-indigo-600/90',
    emoji: '🏸',
    label: 'Padel',
  },
  Football: {
    gradient: 'from-green-600 to-green-900',
    badgeBg: 'bg-green-700/90',
    emoji: '⚽',
    label: 'Football',
  },
}

export const categoryFilters = [
  { id: 'all',          label: 'Toutes',       emoji: '✨' },
  { id: 'Sea',          label: 'Sea',           emoji: '🏄‍♂️' },
  { id: 'Team Building',label: 'Team Building', emoji: '🎮' },
  { id: 'Ride/Roulez',  label: 'Ride / Roulez', emoji: '🚴' },
  { id: 'Golf',         label: 'Golf',          emoji: '⛳' },
  { id: 'Tennis',       label: 'Tennis',        emoji: '🎾' },
  { id: 'Padel',        label: 'Padel',         emoji: '🏸' },
  { id: 'Football',     label: 'Football',      emoji: '⚽' },
]

export const activities = [
  // ── Sea ──────────────────────────────────────────────────────────────────
  {
    id: 1,
    name: 'Marina Yachting Gammarth',
    location: 'Gammarth Marina, Tunis',
    category: 'Sea',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 2,
    name: 'Nautica Center',
    location: 'La Marsa, Tunis',
    category: 'Sea',
    image: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=600&q=80',
  },

  // ── Team Building ─────────────────────────────────────────────────────────
  {
    id: 3,
    name: 'Escape Room Tunisia – Bardo',
    location: 'Bardo, Tunis',
    category: 'Team Building',
    image: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 4,
    name: 'Escape Room Tunisia – La Marsa',
    location: 'La Marsa, Tunis',
    category: 'Team Building',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 5,
    name: 'Laser Game Tunis',
    location: 'Tunis Centre',
    category: 'Team Building',
    image: 'https://images.unsplash.com/photo-1488229297570-58520851e868?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 6,
    name: 'VR Gaming Tunis',
    location: 'Tunis Centre, Tunis',
    category: 'Team Building',
    image: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=600&q=80',
  },

  // ── Ride / Roulez ─────────────────────────────────────────────────────────
  {
    id: 7,
    name: 'Le Lemon Tour',
    location: 'Carthage Salammbô, Tunis',
    category: 'Ride/Roulez',
    image: 'https://images.unsplash.com/photo-1471506480208-91b3a4cc78be?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 8,
    name: 'Jride – La Marsa',
    location: 'La Marsa, Tunis',
    category: 'Ride/Roulez',
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 9,
    name: 'Speedy Scooter',
    location: 'Tunisia Mall, Berges Du Lac 2',
    category: 'Ride/Roulez',
    image: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 10,
    name: 'Menzah Vélo',
    location: 'El Menzah 1, Tunis',
    category: 'Ride/Roulez',
    image: 'https://images.unsplash.com/photo-1534787238916-9ba6764efd4f?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 11,
    name: 'Lac Vélo',
    location: 'Berges Du Lac 1, Tunis',
    category: 'Ride/Roulez',
    image: 'https://images.unsplash.com/photo-1476611338391-6f395a0dd82e?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 12,
    name: 'Vélo Smart',
    location: 'Carthage Salammbô, Tunis',
    category: 'Ride/Roulez',
    image: 'https://images.unsplash.com/photo-1526570207772-784d36084510?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 13,
    name: 'TunisGo',
    location: 'Tunis Centre & Berges Du Lac',
    category: 'Ride/Roulez',
    image: 'https://images.unsplash.com/photo-1505705694340-019e1e335916?auto=format&fit=crop&w=600&q=80',
  },

  // ── Golf ──────────────────────────────────────────────────────────────────
  {
    id: 14,
    name: 'The Residence Golf – Gammarth',
    location: 'Gammarth, Tunis',
    category: 'Golf',
    image: 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=600&q=80',
  },

  // ── Tennis ────────────────────────────────────────────────────────────────
  {
    id: 15,
    name: 'El Mouradi Gammarth',
    location: 'Gammarth, Tunis',
    category: 'Tennis',
    image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 16,
    name: 'La Marsa Tennis Club',
    location: 'La Marsa, Tunis',
    category: 'Tennis',
    image: 'https://images.unsplash.com/photo-1599391398131-cd12c0f71fe5?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 17,
    name: 'Tennis Club de Carthage',
    location: 'Carthage Hannibal, Tunis',
    category: 'Tennis',
    image: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 18,
    name: 'Tennis Club de Gammarth',
    location: 'Gammarth, Tunis',
    category: 'Tennis',
    image: 'https://images.unsplash.com/photo-1571748982800-fa51082c2224?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 19,
    name: 'Tennis Club de Tunis',
    location: 'El Menzah 1, Tunis',
    category: 'Tennis',
    image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=600&q=80',
  },

  // ── Padel ─────────────────────────────────────────────────────────────────
  {
    id: 20,
    name: 'Olympysky Club – Padel',
    location: 'Tunis (Lac Nord)',
    category: 'Padel',
    image: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 21,
    name: 'Sassi Padel',
    location: 'Sidi Hssine, Tunis',
    category: 'Padel',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 22,
    name: 'Padel Club Sidi Bou',
    location: 'Sidi Bou Said, Tunis',
    category: 'Padel',
    image: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 23,
    name: 'Padel Marsa',
    location: 'La Marsa, Tunis',
    category: 'Padel',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 24,
    name: 'Le Club de Gammarth',
    location: 'Gammarth, Tunis',
    category: 'Padel',
    image: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 25,
    name: 'Aecor Training Camp',
    location: 'Berges Du Lac 1, Tunis',
    category: 'Padel',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=600&q=80',
  },

  // ── Football ──────────────────────────────────────────────────────────────
  {
    id: 26,
    name: 'Olympysky Club',
    location: 'Les Berges Du Lac 2, Tunis',
    category: 'Football',
    image: 'https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 27,
    name: 'Le Club',
    location: 'Gammarth, Tunis',
    category: 'Football',
    image: 'https://images.unsplash.com/photo-1553778263-73a83bab9b0c?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 28,
    name: 'The Hills Academy',
    location: 'Carthage Présidence, Tunis',
    category: 'Football',
    image: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 29,
    name: 'Marselone',
    location: 'La Marsa Essaâda, Tunis',
    category: 'Football',
    image: 'https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 30,
    name: 'Five Stars Club',
    location: 'Tunis Centre',
    category: 'Football',
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 31,
    name: 'Lake Club',
    location: 'Les Berges Du Lac, Tunis',
    category: 'Football',
    image: 'https://images.unsplash.com/photo-1486286701208-1d58e9338013?auto=format&fit=crop&w=600&q=80',
  },
]
