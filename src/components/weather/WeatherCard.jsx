import './WeatherCard.css';

/** Displays current weather and an indoor/outdoor recommendation. */
function WeatherCard({ weather }) {
  const { advice } = weather;

  return (
    <section className="card weather-card" aria-label={`Weather in ${weather.city}`}>
      <h2>Weather in {weather.city}</h2>
      <div className="weather-card__now">
        {weather.icon && <img src={weather.icon} alt="" width="64" height="64" />}
        <p>
          <strong className="weather-card__temp">{weather.temperature}°C</strong>{' '}
          <span className="weather-card__description">{weather.description}</span>
          <br />
          Feels like {weather.feelsLike}°C · Humidity {weather.humidity}% · Wind{' '}
          {Math.round(weather.windSpeed * 3.6)} km/h
        </p>
      </div>
      <p className={`weather-card__advice weather-card__advice--${advice.setting}`}>
        <strong>{advice.setting === 'outdoor' ? '☀️ Outdoor day' : '🏠 Indoor day'}:</strong>{' '}
        {advice.reason}
      </p>
    </section>
  );
}

export default WeatherCard;
