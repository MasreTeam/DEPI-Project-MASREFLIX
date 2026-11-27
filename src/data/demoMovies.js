import { GENRE_IDS, deriveTags } from '../utils/tags';

// Fictional titles with generated SVG art, so demo mode needs no network and uses no real posters.
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const wrap = (title, max) => {
  const lines = [];
  let cur = '';
  title.split(' ').forEach((w) => {
    if (cur && `${cur} ${w}`.length > max) { lines.push(cur); cur = w; } else cur = `${cur} ${w}`.trim();
  });
  return [...lines, cur];
};
function art(title, hue, w, h, size, max) {
  const text = wrap(title, max)
    .map((l, i) => `<text x="${w / 2}" y="${h * 0.62 + i * size * 1.2}" text-anchor="middle" font-family="Manrope,Arial,sans-serif" font-weight="800" font-size="${size}" fill="#f5f5f5">${esc(l)}</text>`)
    .join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${hue},55%,30%)"/><stop offset="1" stop-color="hsl(${(hue + 50) % 360},60%,9%)"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#g)"/><circle cx="${w * 0.7}" cy="${h * 0.28}" r="${h * 0.16}" fill="hsl(${hue},80%,60%)" fill-opacity="0.28"/>${text}</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
const poster = (t, hue) => art(t, hue, 400, 600, 40, 12);
const backdrop = (t, hue) => art(t, hue, 1280, 720, 72, 24);

// [title, year, rating, runtime, genres, local-only tags, hue, overview]
const ROWS = [
  ['Beyond the Signal', 2024, 7.8, 118, ['Science Fiction'], [], 210, 'A radio astronomer decodes a message that was meant for someone else.'],
  ['Crimson Hours', 2023, 7.1, 104, ['Thriller', 'Mystery'], [], 350, 'A night-shift nurse notices the same patient admitted under three names.'],
  ['The Last Divide', 2022, 8.0, 131, ['Drama'], [], 195, 'Two brothers meet at their late father’s farm to decide what to sell.'],
  ['State of Night', 2024, 6.9, 99, ['Thriller'], [], 260, 'A city-wide blackout gives a courier six hours to deliver one envelope.'],
  ['Dark Waves', 2021, 7.4, 112, ['Mystery', 'Drama'], [], 230, 'A marine archivist follows a trail of logbooks to a ship that never sank.'],
  ['Lunar Dust', 2025, 8.3, 125, ['Science Fiction', 'Adventure'], [], 40, 'A repair crew stranded on the Moon races to restart a buried power plant.'],
  ['Red Room', 2023, 6.7, 96, ['Thriller'], [], 0, 'An escape-room designer realizes someone is rewriting her puzzles.'],
  ['The Crossing', 2020, 7.6, 121, ['Drama', 'Adventure'], [], 20, 'A ferry pilot and a stowaway share a winter on an unmapped river.'],
  ['The Silent Path', 2022, 7.9, 108, ['Drama'], [], 170, 'A retired guide walks a final pilgrimage route with her estranged son.'],
  ['Afterglow', 2024, 7.2, 102, ['Romance', 'Drama'], [], 320, 'Two photographers keep running into each other at the same sunset.'],
  ['First Orbit', 2025, 7.5, 115, ['Science Fiction'], [], 280, 'The first civilian crew in orbit must trust a failing navigation system.'],
  ['Into the Forest', 2021, 7.7, 110, ['Drama', 'Adventure'], ['Nature'], 140, 'A botanist and a park ranger track a rare bloom deep into old growth.'],
  ['Paper Lanterns', 2023, 7.0, 98, ['Romance'], [], 30, 'A lantern maker and a food critic spend one festival night together.'],
  ['Salt and Static', 2022, 6.8, 93, ['Drama'], ['Experimental'], 180, 'Found footage, field recordings and a coastline that keeps changing.'],
  ['The Weight of Rain', 2019, 8.1, 128, ['Drama', 'Romance'], [], 215, 'Letters between two strangers survive a decade of storms.'],
  ['Hollow Season', 2024, 7.3, 106, ['Mystery', 'Thriller'], [], 285, 'A small-town festival ends when the mayor disappears mid-speech.'],
  ['Glass Tide', 2021, 7.6, 117, ['Science Fiction', 'Mystery'], [], 190, 'A tidal lab finds a pattern in the sea that predicts disasters.'],
  ['Evergreen Run', 2023, 7.2, 101, ['Adventure'], ['Nature'], 120, 'Three friends attempt a 400 km trail run through protected forest.'],
  ['Nine Floors Down', 2020, 7.0, 97, ['Thriller'], [], 340, 'An elevator inspector finds a tenth basement that is not on the plans.'],
  ['Quiet Machines', 2025, 7.9, 122, ['Science Fiction', 'Drama'], [], 250, 'A factory town debates what to do when its robots start to hum.'],
  ['Field Notes', 2022, 6.9, 89, ['Documentary'], ['Nature'], 95, 'A year of observations from a wetland that is slowly disappearing.'],
  ['Velvet Hour', 2023, 7.4, 109, ['Romance', 'Drama'], [], 330, 'A jazz club on its last night brings old partners back onto the floor.'],
  ['Fractured Light', 2021, 7.1, 100, ['Mystery'], ['Experimental'], 60, 'Six short films, one shared object, and no narrator to explain it.'],
  ['The Long Return', 2024, 8.2, 134, ['Drama', 'Adventure'], [], 10, 'A sailor crosses an ocean to reach a family that stopped waiting.'],
];

/** @type {import('../utils/normalizeMovie').MovieSummary[]} */
export const DEMO_MOVIES = ROWS.map(([title, year, rating, runtime, genres, extra, hue, overview], i) => {
  const genreIds = genres.map((g) => GENRE_IDS[g]);
  return {
    id: `demo-${i + 1}`,
    title,
    posterPath: poster(title, hue),
    backdropPath: backdrop(title, hue),
    overview,
    releaseDate: `${year}-${String((i % 12) + 1).padStart(2, '0')}-15`,
    rating,
    genreIds,
    genres,
    runtime,
    tags: deriveTags(genreIds, extra),
    trailerUrl: null,
  };
});

// [title, overview, movie numbers, hue]
const COLLECTION_ROWS = [
  ['The Lunar Trilogy', 'Three films set around one failing moon base.', [6, 11, 20], 40],
  ['Night Shift Stories', 'Tense films that all take place after midnight.', [2, 4, 7, 19], 350],
  ['Quiet Dramas', 'Slow, character-first stories.', [3, 9, 15], 195],
  ['Into the Wild', 'Films made on location in remote landscapes.', [12, 18, 21], 130],
  ['Signals and Tides', 'Mystery meets science fiction.', [1, 5, 17], 215],
  ['Love in Passing', 'Romances built from chance meetings.', [10, 13, 22], 320],
];

export const DEMO_COLLECTIONS = COLLECTION_ROWS.map(([title, overview, movieNumbers, hue], i) => ({
  id: `demo-collection-${i + 1}`,
  kind: 'collection',
  title,
  posterPath: poster(title, hue),
  backdropPath: backdrop(title, hue),
  overview,
  firstMovieId: `demo-${movieNumbers[0]}`,
  movieIds: movieNumbers.map((n) => `demo-${n}`),
}));
