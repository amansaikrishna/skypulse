import { useState } from 'react';
import './App.css';


function getWeatherIcon(code) {
  if (code === 0)                    return '☀️';
  if (code <= 2)                     return '🌤️';
  if (code === 3)                    return '☁️';
  if (code <= 49)                    return '🌫️';
  if (code <= 59)                    return '🌦️';
  if (code <= 69)                    return '🌧️';
  if (code <= 79)                    return '❄️';
  if (code <= 84)                    return '🌧️';
  if (code <= 94)                    return '🌨️';
  return '⛈️';
}

function getWeatherDesc(code) {
  if (code === 0)  return 'Clear Sky';
  if (code <= 2)   return 'Partly Cloudy';
  if (code === 3)  return 'Overcast';
  if (code <= 49)  return 'Foggy';
  if (code <= 59)  return 'Drizzle';
  if (code <= 69)  return 'Rainy';
  if (code <= 79)  return 'Snowy';
  if (code <= 84)  return 'Rain Showers';
  if (code <= 94)  return 'Snow Showers';
  return 'Thunderstorm';
}

function App() {
  const [city, setCity]       = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  async function handleResponse(response) {
    const data = await response.json();
    if (data.error) {
      setError(data.error);
      setWeather(null);
    } else {
      setWeather(data);
    }
    setLoading(false);
  }

  async function search() {
    if (!city.trim()) return;
    setLoading(true);
    setError(null);
    setWeather(null);
    const response = await fetch(`http://localhost:5000/weather?city=${city}`);
    handleResponse(response);
  }

  async function locate() {
    setLoading(true);
    setError(null);
    setWeather(null);
    navigator.geolocation.getCurrentPosition(async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      const response = await fetch(`http://localhost:5000/weather?lat=${lat}&lon=${lon}`);
      handleResponse(response);
    });
  }

  const current = weather?.weather?.current;
  const daily   = weather?.weather?.daily;

  return (
    <div className="app">
      <h1 className="logo">Sky<span>Pulse</span></h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter a city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && search()}
        />
        <button onClick={search}>Search</button>
        <button className="locate-btn" onClick={locate}>📍 Locate</button>
      </div>

      {loading && <p className="status">Searching...</p>}
      {error   && <p className="error">{error}</p>}

      {weather && !loading && (
        <div className="weather-card">
          <h2>{weather.name}, {weather.country}</h2>
          <div className="weather-icon">{getWeatherIcon(current.weather_code)}</div>
          <p className="temp">{Math.round(current.temperature_2m)}°C</p>
          <p className="desc">{getWeatherDesc(current.weather_code)}</p>
          <p className="desc">Feels like {Math.round(current.apparent_temperature)}°C</p>
          <p className="desc">
            💧 {current.relative_humidity_2m}% humidity &nbsp;&nbsp; 
            💨 {current.wind_speed_10m} km/h wind
          </p>
        </div>
      )}

      {weather && !loading && daily && (
      <div className="forecast">
          <h3 className="forecast-title">5 Day Forecast</h3>
          <div className="forecast-row">
            {daily.time.slice(1, 6).map((date, i) => (
              <div className="forecast-card" key={i}>
                <p className="forecast-day">
                  {new Date(date).toLocaleDateString('en-US', { weekday: 'short' })}
                </p>
                <div className="forecast-icon">{getWeatherIcon(daily.weather_code[i + 1])}</div>
                <p className="forecast-temp">{Math.round(daily.temperature_2m_max[i + 1])}°</p>
                <p className="forecast-desc">{Math.round(daily.temperature_2m_min[i + 1])}°</p>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}

export default App;