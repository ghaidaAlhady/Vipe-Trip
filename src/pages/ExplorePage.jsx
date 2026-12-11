/**
 * Explore: choose a mood and city, then see suggested places and the weather.
 * FOUNDATION VERSION - time/budget filters, search box and saving plans come in Phase 2.
 */
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Alert from '../components/common/Alert';
import Button from '../components/common/Button';
import FormField from '../components/common/FormField';
import Loader from '../components/common/Loader';
import MoodSelector from '../components/common/MoodSelector';
import PageHeader from '../components/common/PageHeader';
import PlaceCard from '../components/places/PlaceCard';
import WeatherCard from '../components/weather/WeatherCard';
import { getPlacesForMood } from '../services/placesService';
import { getCurrentWeather } from '../services/weatherService';
import { CITIES, getMoodById } from '../utils/constants';

function ExplorePage() {
  const [searchParams] = useSearchParams();
  const [mood, setMood] = useState(searchParams.get('mood') || '');
  const [city, setCity] = useState(CITIES[0]);

  const [places, setPlaces] = useState([]);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [placesError, setPlacesError] = useState('');
  const [weatherError, setWeatherError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  async function handleSearch(event) {
    event.preventDefault();
    const selectedMood = getMoodById(mood);
    if (!selectedMood) {
      setPlacesError('Please choose a mood first.');
      return;
    }

    setLoading(true);
    setPlacesError('');
    setWeatherError('');

    // Run both requests at the same time; one failing should not hide the other.
    const [placesResult, weatherResult] = await Promise.allSettled([
      getPlacesForMood(city, selectedMood.categories),
      getCurrentWeather(city),
    ]);

    if (placesResult.status === 'fulfilled') {
      setPlaces(placesResult.value.places);
    } else {
      setPlaces([]);
      setPlacesError(placesResult.reason.message);
    }

    if (weatherResult.status === 'fulfilled') {
      setWeather(weatherResult.value);
    } else {
      setWeather(null);
      setWeatherError(weatherResult.reason.message);
    }

    setHasSearched(true);
    setLoading(false);
  }

  return (
    <>
      <PageHeader title="Explore" subtitle="Find places that match your mood." />

      <form className="card form" onSubmit={handleSearch} style={{ marginBottom: '1.5rem' }}>
        <MoodSelector value={mood} onChange={setMood} />
        <div className="form-row">
          <FormField
            id="city"
            label="City"
            as="select"
            value={city}
            onChange={(event) => setCity(event.target.value)}
          >
            {CITIES.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </FormField>
          <Button type="submit" disabled={loading}>
            {loading ? 'Searching...' : 'Show suggestions'}
          </Button>
        </div>
      </form>

      {loading && <Loader message="Finding places for you..." />}

      {!loading && (
        <>
          <Alert type="error">{weatherError}</Alert>
          {weather && <WeatherCard weather={weather} />}

          <h2 style={{ marginTop: '1.5rem' }}>Suggested places</h2>
          <Alert type="error">{placesError}</Alert>
          {hasSearched && !placesError && places.length === 0 && (
            <Alert type="info">No places found for this mood. Try another city or mood.</Alert>
          )}
          <div className="grid">
            {places.map((place) => (
              <PlaceCard key={place.id} place={place} />
            ))}
          </div>
        </>
      )}
    </>
  );
}

export default ExplorePage;
