/**
 * OpenWeather integration: current weather for a city.
 */
import { OPENWEATHER_API_KEY, OPENWEATHER_URL } from '../config/apiConfig';
import { fetchJson } from './apiClient';

/** Returns a simplified weather object for a city (metric units). */
export async function getCurrentWeather(city) {
  if (!OPENWEATHER_API_KEY) {
    throw new Error('OpenWeather API key is missing. Add VITE_OPENWEATHER_API_KEY to your .env file.');
  }

  const params = new URLSearchParams({ q: city, units: 'metric', appid: OPENWEATHER_API_KEY });
  const data = await fetchJson(`${OPENWEATHER_URL}?${params}`);

  const condition = data.weather?.[0] || {};
  return {
    city: data.name,
    temperature: Math.round(data.main.temp),
    feelsLike: Math.round(data.main.feels_like),
    humidity: data.main.humidity,
    description: condition.description || '',
    main: condition.main || '',
    icon: condition.icon ? `https://openweathermap.org/img/wn/${condition.icon}@2x.png` : '',
    isGoodForOutdoor: isGoodForOutdoor(condition.main, data.main.temp),
  };
}

/** Simple rule to suggest indoor vs outdoor activities. */
function isGoodForOutdoor(main, temperature) {
  const badConditions = ['Rain', 'Thunderstorm', 'Snow', 'Dust', 'Sand'];
  return !badConditions.includes(main) && temperature >= 10 && temperature <= 35;
}
