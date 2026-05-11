// Mock content for the StreamList prototype.
// Image URLs come from the original Stitch mockups; swap with your own CDN as needed.

const POSTER = (seed) =>
  `https://picsum.photos/seed/${seed}/600/900`;

const BACKDROP = (seed) =>
  `https://picsum.photos/seed/${seed}/1280/720`;

const AVATAR =
  'https://i.pravatar.cc/150?img=12';

export const profile = {
  name: 'Alex',
  avatar: AVATAR,
};

export const genres = ['All', 'Action', 'Drama', 'Comedy', 'Sci-Fi', 'Horror', 'Documentary'];

export const featured = {
  id: 'neon-drift',
  badge: 'New Release',
  title: 'NEON DRIFT',
  synopsis:
    'In a city that never sleeps, one driver must outrun the shadows of his past to secure a future he never thought possible.',
  backdrop: BACKDROP('neon-drift'),
};

export const trending = [
  { id: 't1', title: 'The Last Empire', meta: '2024 \u2022 Action', poster: POSTER('last-empire') },
  { id: 't2', title: "Director's Cut", meta: '2023 \u2022 Thriller', poster: POSTER('directors-cut') },
  { id: 't3', title: 'Silent Woods', meta: '2024 \u2022 Horror', poster: POSTER('silent-woods') },
  { id: 't4', title: 'Gold Rush', meta: '2024 \u2022 Documentary', poster: POSTER('gold-rush') },
  { id: 't5', title: 'Midnight Road', meta: '2023 \u2022 Noir', poster: POSTER('midnight-road') },
];

export const topRated = [
  { id: 'r1', title: 'Star Bound', meta: '2024 \u2022 Sci-Fi', poster: POSTER('star-bound') },
  { id: 'r2', title: 'Emerald Isle', meta: '2023 \u2022 Adventure', poster: POSTER('emerald-isle') },
  { id: 'r3', title: 'Deep Blue', meta: '2024 \u2022 Drama', poster: POSTER('deep-blue') },
  { id: 'r4', title: 'The Eye', meta: '2022 \u2022 Sci-Fi', poster: POSTER('the-eye') },
  { id: 'r5', title: 'Last Stop', meta: '2024 \u2022 Indie', poster: POSTER('last-stop') },
];

export const action = [
  { id: 'a1', title: 'Speed Limit', meta: '2024 \u2022 Action', poster: POSTER('speed-limit') },
  { id: 'a2', title: 'Skyline Run', meta: '2023 \u2022 Action', poster: POSTER('skyline-run') },
  { id: 'a3', title: 'Katana', meta: '2024 \u2022 Action', poster: POSTER('katana') },
  { id: 'a4', title: 'Extraction', meta: '2024 \u2022 Action', poster: POSTER('extraction') },
  { id: 'a5', title: 'Forge Master', meta: '2024 \u2022 Action', poster: POSTER('forge-master') },
];

export const watchlist = [
  {
    id: 'w1',
    title: 'Neon Drift',
    year: '2024',
    genres: 'Sci-Fi / Action',
    rating: 8.4,
    poster: POSTER('neon-drift-poster'),
  },
  {
    id: 'w2',
    title: 'The Silent Room',
    year: '2023',
    genres: 'Drama',
    rating: 9.1,
    poster: POSTER('silent-room'),
  },
  {
    id: 'w3',
    title: 'Interstellar Void',
    year: '2024',
    genres: 'Animation / Fantasy',
    rating: 7.8,
    poster: POSTER('interstellar-void'),
  },
  {
    id: 'w4',
    title: 'Shadow Manor',
    year: '2022',
    genres: 'Horror / Mystery',
    rating: 6.9,
    poster: POSTER('shadow-manor'),
  },
];

export const watchlistSuggestions = [
  { id: 's1', title: 'Chrome Rebels', tag: 'Sci-Fi Thriller', backdrop: BACKDROP('chrome-rebels') },
  { id: 's2', title: 'Mars Horizon', tag: 'Documentary', backdrop: BACKDROP('mars-horizon') },
  { id: 's3', title: "Director's Cut", tag: 'Talk Show', backdrop: BACKDROP('directors-cut-2') },
];

export const recentSearches = ['Interstellar Journey', 'The Dark Knight', 'Quentin Tarantino'];

export const searchTrendingFeatured = {
  id: 'neon-pulse',
  title: 'Neon Pulse',
  meta: 'Sci-Fi \u2022 2024 \u2022 2h 15m',
  badge: 'Featured',
  backdrop: BACKDROP('neon-pulse'),
};

export const searchTrendingPosters = [
  { id: 'sp1', title: 'Vintage Reel', tag: 'Documentary', rating: 4.8, poster: POSTER('vintage-reel') },
  { id: 'sp2', title: 'Silent Rows', tag: 'Thriller', rating: 4.5, poster: POSTER('silent-rows') },
  { id: 'sp3', title: 'Golden Ticket', tag: 'Romance', rating: 4.2, poster: POSTER('golden-ticket') },
];

export const sciFiResults = [
  { id: 'sr1', title: 'Neon Drift', year: '2024', poster: POSTER('neon-drift-result') },
  { id: 'sr2', title: 'Star Bound', year: '2024', poster: POSTER('star-bound-result') },
  { id: 'sr3', title: 'Digital Ghost', year: '2023', poster: POSTER('digital-ghost') },
  { id: 'sr4', title: 'Synth City', year: '2024', poster: POSTER('synth-city') },
  { id: 'sr5', title: 'Cyber Pulse', year: '2023', poster: POSTER('cyber-pulse') },
  { id: 'sr6', title: 'The Last Empire', year: '2024', poster: POSTER('last-empire-result') },
];

export const movieDetail = {
  id: 'neon-drift',
  title: 'NEON DRIFT',
  year: '2024',
  rating: 9.2,
  genre: 'Sci-Fi',
  runtime: '1h 48m',
  backdrop: BACKDROP('neon-drift-detail'),
  synopsis:
    'In a sprawling metropolis fueled by bioluminescent technology, a disgraced pilot is forced back into the high-stakes underworld of illegal street racing. As the lines between human and machine blur, he must navigate a web of corporate espionage and neon-lit danger to save the city he once called home.',
  cast: [
    { id: 'c1', name: 'Alex Rivera', character: 'Kaelen', avatar: 'https://i.pravatar.cc/150?img=33' },
    { id: 'c2', name: 'Mina Sato', character: 'Nyx', avatar: 'https://i.pravatar.cc/150?img=47' },
    { id: 'c3', name: 'Victor Vane', character: 'The Boss', avatar: 'https://i.pravatar.cc/150?img=15' },
  ],
  moreLikeThis: [
    { id: 'm1', title: 'Synth City', poster: POSTER('synth-city-detail') },
    { id: 'm2', title: 'Digital Ghost', poster: POSTER('digital-ghost-detail') },
    { id: 'm3', title: 'Chrome Rebels', poster: POSTER('chrome-rebels-detail') },
  ],
};
