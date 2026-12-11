/**
 * App-wide constants: moods, cities and limits from the project proposal.
 */

// Each mood maps to Geoapify place categories used for suggestions.
// Category list: https://apidocs.geoapify.com/docs/places/#categories
export const MOODS = [
  {
    id: 'relax',
    label: 'Relax',
    icon: '🌿',
    description: 'Calm parks, cafés and quiet spots.',
    categories: 'leisure.park,catering.cafe,beach',
  },
  {
    id: 'adventure',
    label: 'Adventure',
    icon: '🧗',
    description: 'Nature, sports and active outings.',
    categories: 'natural,sport,activity',
  },
  {
    id: 'fun',
    label: 'Fun',
    icon: '🎉',
    description: 'Entertainment, games and lively places.',
    categories: 'entertainment,catering.restaurant',
  },
  {
    id: 'culture',
    label: 'Culture',
    icon: '🏛️',
    description: 'Museums, galleries and historic sights.',
    categories: 'entertainment.culture,entertainment.museum,tourism.sights',
  },
];

// Starter list of cities for selects. Users can still type any city in search.
export const CITIES = ['Riyadh', 'Jeddah', 'Makkah', 'Madinah', 'Dammam', 'Abha', 'Taif', 'AlUla'];

// Group size limit from the proposal ("a group for up to 10 participants").
export const MAX_GROUP_SIZE = 10;
export const MIN_GROUP_SIZE = 2;

// Radius (meters) around the city centre used when searching for places.
export const PLACES_SEARCH_RADIUS = 10000;

/** Returns the mood object for an id, or undefined. */
export function getMoodById(id) {
  return MOODS.find((mood) => mood.id === id);
}
