
import { useState } from "react";
import axios from "axios";
import {
  Search,
  MapPin,
  Thermometer,
  Droplets,
  Wind,
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
} from "lucide-react";
import "./Weather.css";

const GEOCODING_API = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_API = "https://api.open-meteo.com/v1/forecast";

const getWeatherInfo = (code) => {
  if (code === 0) return { text: "Clear Sky", icon: Sun };
  if ([1, 2, 3].includes(code))
    return { text: "Partly Cloudy", icon: Cloud };
  if ([45, 48].includes(code))
    return { text: "Foggy", icon: Cloud };
  if ([51, 53, 55, 56, 57].includes(code))
    return { text: "Drizzle", icon: CloudRain };
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code))
    return { text: "Rainy", icon: CloudRain };
  if ([71, 73, 75, 77, 85, 86].includes(code))
    return { text: "Snowy", icon: CloudSnow };
  if ([95, 96, 99].includes(code))
    return { text: "Thunderstorm", icon: CloudLightning };

  return { text: "Unknown", icon: Cloud };
};

const Weather = () => {
  const [city, setCity] = useState("");
  const [location, setLocation] = useState(null);
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchWeather = async (e) => {
    e.preventDefault();

    if (!city.trim()) {
      setError("Please enter a city name.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setWeather(null);
      setForecast([]);

      // Find city coordinates
      const locationResponse = await axios.get(GEOCODING_API, {
        params: {
          name: city.trim(),
          count: 1,
          language: "en",
          format: "json",
        },
      });

      const places = locationResponse.data.results;

      if (!places || places.length === 0) {
        setError("City not found. Please try another city.");
        return;
      }

      const place = places[0];

      setLocation(place);

      // Get current weather and 7-day forecast
      const weatherResponse = await axios.get(WEATHER_API, {
        params: {
          latitude: place.latitude,
          longitude: place.longitude,
          current:
            "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m",
          daily:
            "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
          forecast_days: 7,
          timezone: "auto",
        },
      });

      setWeather(weatherResponse.data.current);

      const daily = weatherResponse.data.daily;

      const forecastData = daily.time.map((date, index) => ({
        date,
        code: daily.weather_code[index],
        maxTemp: daily.temperature_2m_max[index],
        minTemp: daily.temperature_2m_min[index],
        rainChance:
          daily.precipitation_probability_max?.[index] ?? null,
      }));

      setForecast(forecastData);
    } catch (err) {
      console.error("Weather error:", err);
      setError("Unable to fetch weather. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const currentWeather = weather
    ? getWeatherInfo(weather.weather_code)
    : null;

  const CurrentIcon = currentWeather?.icon;

  return (
    <div className="weather-page">
      <div className="weather-container">

        <div className="weather-heading">
          <span>PACKGO TRAVEL TOOLS</span>
          <h1>Weather Forecast</h1>
          <p>
            Check the weather before planning your next adventure.
          </p>
        </div>

        <form className="weather-search" onSubmit={searchWeather}>
          <div className="weather-search-input">
            <MapPin size={19} />
            <input
              type="text"
              placeholder="Search city (e.g. Jaipur, Mumbai, Pune)"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>

          <button type="submit" disabled={loading}>
            <Search size={18} />
            {loading ? "Searching..." : "Search"}
          </button>
        </form>

        {error && (
          <div className="weather-error">{error}</div>
        )}

        {!weather && !loading && !error && (
          <div className="weather-empty">
            <Sun size={55} />
            <h2>Explore the weather</h2>
            <p>
              Enter a city name to see current weather and a
              7-day forecast.
            </p>
          </div>
        )}

        {loading && (
          <div className="weather-loading">
            Loading weather information...
          </div>
        )}

        {weather && location && (
          <>
            <div className="current-weather-card">

              <div className="current-weather-top">
                <div>
                  <span>CURRENT WEATHER</span>
                  <h2>
                    {location.name}, {location.country}
                  </h2>
                  <p>
                    {location.admin1 || "Weather information"}
                  </p>
                </div>

                <MapPin size={24} />
              </div>

              <div className="current-weather-main">
                <div className="current-temperature">
                  <h1>
                    {Math.round(weather.temperature_2m)}°
                  </h1>
                  <p>{currentWeather.text}</p>
                </div>

                {CurrentIcon && (
                  <CurrentIcon size={85} strokeWidth={1.3} />
                )}
              </div>

              <p className="feels-like">
                Feels like {Math.round(weather.apparent_temperature)}°C
              </p>

              <div className="weather-details-grid">

                <div className="weather-detail">
                  <Droplets size={23} />
                  <div>
                    <span>Humidity</span>
                    <strong>
                      {weather.relative_humidity_2m}%
                    </strong>
                  </div>
                </div>

                <div className="weather-detail">
                  <Wind size={23} />
                  <div>
                    <span>Wind Speed</span>
                    <strong>
                      {weather.wind_speed_10m} km/h
                    </strong>
                  </div>
                </div>

                <div className="weather-detail">
                  <Thermometer size={23} />
                  <div>
                    <span>Temperature</span>
                    <strong>
                      {Math.round(weather.temperature_2m)}°C
                    </strong>
                  </div>
                </div>

              </div>
            </div>

            <div className="forecast-section">
              <h2>7-Day Weather Forecast</h2>
              <p>Weather forecast for {location.name}</p>

              <div className="forecast-grid">
                {forecast.map((day, index) => {
                  const info = getWeatherInfo(day.code);
                  const DayIcon = info.icon;

                  return (
                    <div className="forecast-card" key={day.date}>
                      <h3>
                        {index === 0
                          ? "Today"
                          : new Date(
                              day.date + "T00:00:00"
                            ).toLocaleDateString("en-IN", {
                              weekday: "short",
                            })}
                      </h3>

                      <DayIcon size={35} />

                      <span>{info.text}</span>

                      <div className="forecast-temperatures">
                        <strong>
                          {Math.round(day.maxTemp)}°
                        </strong>
                        <span>
                          {Math.round(day.minTemp)}°
                        </span>
                      </div>

                      <small>
                        {day.rainChance === null
                          ? "Rain: N/A"
                          : `Rain: ${day.rainChance}%`}
                      </small>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}

      </div>
    </div>
  );
};

export default Weather;
