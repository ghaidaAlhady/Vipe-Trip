/** Displays current weather and an indoor/outdoor hint. */
function WeatherCard({ weather }) {
  return (
    <section className="card" aria-label={`Weather in ${weather.city}`}>
      <h2>Weather in {weather.city}</h2>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        {weather.icon && <img src={weather.icon} alt="" width="64" height="64" />}
        <p style={{ margin: 0 }}>
          <strong>{weather.temperature}°C</strong> · {weather.description}
          <br />
          Feels like {weather.feelsLike}°C · Humidity {weather.humidity}%
        </p>
      </div>
      <p>
        {weather.isGoodForOutdoor
          ? '☀️ Good weather for outdoor activities.'
          : '🏠 Indoor activities are recommended today.'}
      </p>
    </section>
  );
}

export default WeatherCard;
