/**
 * Geoapify integration: find a city's coordinates, then nearby places for a mood.
 */
import {
  GEOAPIFY_API_KEY,
  GEOAPIFY_GEOCODE_URL,
  GEOAPIFY_PLACES_URL,
} from '../config/apiConfig';
import { PLACES_SEARCH_RADIUS } from '../utils/constants';
import { fetchJson } from './apiClient';

function ensureApiKey() {
  if (!GEOAPIFY_API_KEY) {
    throw new Error('Geoapify API key is missing. Add VITE_GEOAPIFY_API_KEY to your .env file.');
  }
}

/** Returns { name, lat, lon } for a city name. */
export async function getCityCoordinates(city) {
  ensureApiKey();
  const params = new URLSearchParams({
    text: city,
    type: 'city',
    format: 'json',
    limit: '1',
    apiKey: GEOAPIFY_API_KEY,
  });

  const data = await fetchJson(`${GEOAPIFY_GEOCODE_URL}?${params}`);
  const result = data.results?.[0];
  if (!result) throw new Error(`We could not find the city "${city}".`);

  return { name: result.city || city, lat: result.lat, lon: result.lon };
}

/**
 * Returns a simplified list of places around the given coordinates.
 * @param {{lat:number, lon:number}} coords
 * @param {string} categories Geoapify categories (comma separated)
 */
export async function getPlacesNearby(coords, categories, limit = 20) {
  ensureApiKey();
  const params = new URLSearchParams({
    categories,
    filter: `circle:${coords.lon},${coords.lat},${PLACES_SEARCH_RADIUS}`,
    bias: `proximity:${coords.lon},${coords.lat}`,
    limit: String(limit),
    apiKey: GEOAPIFY_API_KEY,
  });

  const data = await fetchJson(`${GEOAPIFY_PLACES_URL}?${params}`);

  // Keep only the fields the UI needs, and skip places without a name.
  return (data.features || [])
    .map((feature) => feature.properties)
    .filter((place) => place.name)
    .map((place) => ({
      id: place.place_id,
      name: place.name,
      address: place.address_line2 || place.formatted || '',
      categories: place.categories || [],
      lat: place.lat,
      lon: place.lon,
    }));
}

/** Convenience helper: city name + mood categories -> places. */
export async function getPlacesForMood(city, categories) {
  const coords = await getCityCoordinates(city);
  const places = await getPlacesNearby(coords, categories);
  return { city: coords, places };
}
