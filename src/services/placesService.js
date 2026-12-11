/**
 * Geoapify integration: find a city's coordinates, then nearby places for a mood.
 * All results come live from the Geoapify API (no hardcoded places).
 */
import {
  GEOAPIFY_API_KEY,
  GEOAPIFY_GEOCODE_URL,
  GEOAPIFY_PLACES_URL,
} from '../config/apiConfig';
import {
  PLACES_MIN_BEFORE_FALLBACK,
  PLACES_RESULT_LIMIT,
  PLACES_SEARCH_RADIUS,
} from '../utils/constants';
import { fetchJson } from './apiClient';

function ensureApiKey() {
  if (!GEOAPIFY_API_KEY) {
    throw new Error('Geoapify API key is missing. Add VITE_GEOAPIFY_API_KEY to your .env file.');
  }
}

/** Returns { name, lat, lon } for a city name. Saudi cities are preferred. */
export async function getCityCoordinates(city) {
  ensureApiKey();
  const params = new URLSearchParams({
    text: city,
    type: 'city',
    format: 'json',
    limit: '1',
    bias: 'countrycode:sa', // prefer Saudi results, but still allow other countries
    apiKey: GEOAPIFY_API_KEY,
  });

  const data = await fetchJson(`${GEOAPIFY_GEOCODE_URL}?${params}`);
  const result = data.results?.[0];
  if (!result) throw new Error(`We could not find the city "${city}".`);

  // Show the name the user chose (Geoapify may spell it differently, e.g. "Al-Ula").
  return { name: city, lat: result.lat, lon: result.lon };
}

/**
 * Finds the place's category that matched our search, e.g. "entertainment.cinema".
 * (Geoapify also adds unrelated tags like "building" or "catering.restaurant.pizza".)
 */
function getMatchedCategory(placeCategories, searchedCategories) {
  const matches = placeCategories.filter((category) =>
    searchedCategories.some((searched) => category === searched || category.startsWith(`${searched}.`))
  );
  // The most specific match has the most dot-separated parts.
  matches.sort((a, b) => b.split('.').length - a.split('.').length);
  return matches[0] || placeCategories[0] || '';
}

/** Converts a raw Geoapify place into the small object the UI uses. */
function toPlace(properties, searchedCategories) {
  const englishName = properties.name_international?.en;
  return {
    id: properties.place_id,
    name: englishName || properties.name,
    // Keep the local (often Arabic) name when it differs from the English one.
    localName: englishName && englishName !== properties.name ? properties.name : '',
    address: properties.address_line2 || properties.formatted || '',
    category: getMatchedCategory(properties.categories || [], searchedCategories),
    lat: properties.lat,
    lon: properties.lon,
  };
}

/**
 * Returns places around the given coordinates.
 * @param {{lat:number, lon:number}} coords
 * @param {string} categories Geoapify categories (comma separated)
 */
export async function getPlacesNearby(coords, categories, limit = PLACES_RESULT_LIMIT) {
  ensureApiKey();
  const params = new URLSearchParams({
    categories,
    filter: `circle:${coords.lon},${coords.lat},${PLACES_SEARCH_RADIUS}`,
    bias: `proximity:${coords.lon},${coords.lat}`, // closest places first
    conditions: 'named', // only places that have a name
    limit: String(limit),
    apiKey: GEOAPIFY_API_KEY,
  });

  const data = await fetchJson(`${GEOAPIFY_PLACES_URL}?${params}`);

  return (data.features || [])
    .map((feature) => feature.properties)
    // Skip whole regions/areas (e.g. a city boundary) - they are not places to visit.
    .filter((properties) => !properties.categories?.includes('populated_place'))
    .map((properties) => toPlace(properties, categories.split(',')));
}

/** Removes duplicates (same id, or same name at the same address). */
function removeDuplicates(places) {
  const seen = new Set();
  return places.filter((place) => {
    const key = `${place.name}|${place.address}`;
    if (seen.has(place.id) || seen.has(key)) return false;
    seen.add(place.id);
    seen.add(key);
    return true;
  });
}

/**
 * Main helper used by the Explore page: city coordinates + mood -> places.
 * Searches the mood's main categories first, then tops up with the
 * fallback categories when the city has only a few main results.
 */
export async function getPlacesForMood(coords, mood) {
  let places = await getPlacesNearby(coords, mood.categories);

  if (places.length < PLACES_MIN_BEFORE_FALLBACK && mood.fallbackCategories) {
    const extraPlaces = await getPlacesNearby(coords, mood.fallbackCategories);
    places = [...places, ...extraPlaces];
  }

  return removeDuplicates(places).slice(0, PLACES_RESULT_LIMIT);
}
