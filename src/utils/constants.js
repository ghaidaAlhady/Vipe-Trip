/**
 * App-wide constants: moods, cities and limits from the project proposal.
 */

// Each mood maps to Geoapify place categories (https://apidocs.geoapify.com/docs/places/#categories).
// - categories: the main places for the mood, searched first.
// - fallbackCategories: used only when a city has too few main results
//   (e.g. small cities like AlUla), so the user still gets real suggestions.
// These lists were tested against Riyadh, Jeddah, Makkah, Madinah, Dammam, Abha, Taif and AlUla.
// Avoided on purpose: "tourism.attraction" (mostly street artwork in Saudi data),
// the generic "tourism.sights" (mostly religious landmarks) and "leisure.spa" (mis-tagged places);
// the first two are only used as Culture fallbacks.
export const MOODS = [
  {
    id: 'relax',
    label: 'Relax',
    icon: '🌿',
    description: 'Calm parks, gardens, waterfronts and cafés.',
    categories: 'leisure.park,natural.water,beach',
    fallbackCategories: 'catering.cafe',
  },
  {
    id: 'adventure',
    label: 'Adventure',
    icon: '🧗',
    description: 'Mountains, nature reserves and active sports.',
    categories: [
      'natural.mountain',
      'natural.protected_area',
      'national_park',
      'camping',
      'entertainment.activity_park',
      'entertainment.water_park',
      'sport.sports_centre',
      'sport.stadium',
      'activity.sport_club',
    ].join(','),
    fallbackCategories: 'sport',
  },
  {
    id: 'fun',
    label: 'Fun',
    icon: '🎉',
    description: 'Theme parks, cinemas, games and lively places.',
    categories: [
      'entertainment.theme_park',
      'entertainment.cinema',
      'entertainment.zoo',
      'entertainment.aquarium',
      'entertainment.bowling_alley',
      'entertainment.escape_game',
      'entertainment.amusement_arcade',
      'entertainment.miniature_golf',
    ].join(','),
    fallbackCategories: 'commercial.shopping_mall,catering.restaurant',
  },
  {
    id: 'culture',
    label: 'Culture',
    icon: '🏛️',
    description: 'Museums, theatres, heritage and historic sights.',
    categories: [
      'entertainment.museum',
      'entertainment.culture',
      'heritage',
      'building.historic',
      'tourism.sights.castle',
      'tourism.sights.fort',
      'tourism.sights.archaeological_site',
      'tourism.sights.ruines',
      'tourism.sights.memorial',
      'tourism.sights.city_gate',
    ].join(','),
    // Broader sights, only for cities with few main results (e.g. Abha).
    fallbackCategories: 'tourism.sights,tourism.attraction',
  },
];

// Starter list of cities for selects. Users can still type any city in search.
export const CITIES = ['Riyadh', 'Jeddah', 'Makkah', 'Madinah', 'Dammam', 'Abha', 'Taif', 'AlUla'];

// Group size limit from the proposal ("a group for up to 10 participants").
export const MAX_GROUP_SIZE = 10;
export const MIN_GROUP_SIZE = 2;

// Place search settings.
export const PLACES_SEARCH_RADIUS = 20000; // meters around the city centre
export const PLACES_RESULT_LIMIT = 20; // max places shown per search
export const PLACES_MIN_BEFORE_FALLBACK = 8; // fewer main results than this -> add fallback places

/** Returns the mood object for an id, or undefined. */
export function getMoodById(id) {
  return MOODS.find((mood) => mood.id === id);
}
