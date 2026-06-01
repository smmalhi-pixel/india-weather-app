
import { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [error, setError] = useState('');

  const getWeatherEmoji = (main) => {
    const emojis = {
      Clear: '☀️',
      Clouds: '☁️',
      Rain: '🌧️',
      Drizzle: '🌦️',
      Thunderstorm: '⛈️',
      Snow: '❄️',
      Mist: '🌫️',
      Haze: '🌫️',
    };
    return emojis[main] || '🌤️';
  };

  const searchWeather = async () => {
    if (!city) return;
    try {
      setError('');
      const weatherRes = await axios.get(`https://india-weather-backend.onrender.com/api/weather?city=${city}`);
     const forecastRes = await axios.get(`https://india-weather-backend.onrender.com/api/forecast?city=${city}`);

      setWeather(weatherRes.data);
      setForecast(forecastRes.data);
    } catch (err) {
      setError('City not found! Try another one.');
      setWeather(null);
      setForecast(null);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') searchWeather();
  };

  return (
    <div className="app">
      <h1>🇮🇳 India Weather</h1>
      
      <div className="search-box">
        <input
          type="text"
          placeholder="Enter Indian city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button onClick={searchWeather}>Search</button>
      </div>

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-card">
          <div className="main-weather">
            <span className="emoji">{getWeatherEmoji(weather.weather[0].main)}</span>
            <h2>{Math.round(weather.main.temp)}°C</h2>
            <h3>{weather.name}, {weather.sys.country}</h3>
            <p>{weather.weather[0].description}</p>
          </div>
          
          <div className="details">
            <div><span>🌡️ Feels like:</span> {Math.round(weather.main.feels_like)}°C</div>
            <div><span>💧 Humidity:</span> {weather.main.humidity}%</div>
            <div><span>💨 Wind:</span> {weather.wind.speed} m/s</div>
            <div><span>👁️ Visibility:</span> {(weather.visibility / 1000).toFixed(1)} km</div>
          </div>
        </div>
      )}

      {forecast && (
        <div className="forecast">
          <h3>5-Day Forecast</h3>
          <div className="forecast-grid">
            {forecast.list.filter((_, i) => i % 8 === 0).map((item, index) => (
              <div key={index} className="forecast-card">
                <p>{new Date(item.dt * 1000).toLocaleDateString('en-IN', { weekday: 'short' })}</p>
                <span className="emoji-small">{getWeatherEmoji(item.weather[0].main)}</span>
                <p>{Math.round(item.main.temp)}°C</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;