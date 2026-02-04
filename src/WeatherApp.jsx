
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState, useEffect } from "react";
import "./WeatherApp.css";

export default function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState({
    city: "New Delhi",
    feelsLike: 24.4,
    temp: 25.05,
    tempMin: 25.05,
    tempMax: 25.05,
    humidity: 47,
    weather: "haze",
    windSpeed: 2.5,
    pressure: 1012,
    visibility: 10,
    hourly: [],
    daily: []
  });



  const API_KEY = import.meta.env.VITE_API_KEY || "db5fc4393548725cc70de01f9c759c1f";
  const WEATHER_API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const FORECAST_API_URL = "https://api.openweathermap.org/data/2.5/forecast";

  const fetchWeather = async (city) => {
    try {
      console.log("Fetching weather for:", city);
      // 1. Fetch Current Weather
      let response = await fetch(`${WEATHER_API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
      if (!response.ok) throw new Error("City not found");
      let jsonResponse = await response.json();
      console.log("Weather API Response:", jsonResponse.weather[0]);

      // 2. Fetch Forecast (5 Day / 3 Hour)
      let forecastResponse = await fetch(`${FORECAST_API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
      let forecastJson = await forecastResponse.json();

      // --- Process Forecast Data for Graphs ---

      // A. Hourly Graph Data (Next 24h - approx first 8 segments)
      let hourlyData = forecastJson.list.slice(0, 9).map(item => ({
        time: new Date(item.dt * 1000).toLocaleTimeString([], { hour: '2-digit', hour12: true }),
        temp: Math.round(item.main.temp),
        icon: item.weather[0].icon
      }));

      // B. Daily Graph Data (Next 5 Days)
      let uniqueDays = [];
      let seenDates = new Set();

      forecastJson.list.forEach(item => {
        let date = new Date(item.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' });
        if (!seenDates.has(date)) {
          seenDates.add(date);
          uniqueDays.push({
            day: date,
            tempMax: Math.round(item.main.temp_max),
            tempMin: Math.round(item.main.temp_min),
            temp: Math.round(item.main.temp),
            weather: item.weather[0].main,
            icon: item.weather[0].icon
          });
        }
      });

      // Helper to format unix time to HH:MM
      const formatTime = (unix) => new Date(unix * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      let result = {
        city: jsonResponse.name,
        temp: jsonResponse.main.temp,
        tempMin: jsonResponse.main.temp_min,
        tempMax: jsonResponse.main.temp_max,
        humidity: jsonResponse.main.humidity,
        feelsLike: jsonResponse.main.feels_like,
        weather: jsonResponse.weather[0].description,
        weatherMain: jsonResponse.weather[0].main,
        windSpeed: jsonResponse.wind.speed, // m/s
        windDeg: jsonResponse.wind.deg,
        pressure: jsonResponse.main.pressure,
        visibility: jsonResponse.visibility / 1000,
        sunrise: formatTime(jsonResponse.sys.sunrise),
        sunset: formatTime(jsonResponse.sys.sunset),
        hourly: hourlyData,
        daily: uniqueDays.slice(0, 5)
      };
      setWeatherInfo(result);
      return result;
    } catch (error) {
      console.error("Error fetching weather:", error);
      throw error;
    }
  };

  useEffect(() => {
    fetchWeather("New Delhi");
  }, []);


  // Background Logic
  const getWeatherClass = () => {

    if (!weatherInfo.weather) return "app-container sun";

    const desc = weatherInfo.weather.toLowerCase();
    const temp = weatherInfo.temp;

    console.log(`Current Weather: ${desc}, Temp: ${temp}°C`);

    // Priority 1: Rain/Storm
    if (desc.includes("rain") || desc.includes("drizzle") || desc.includes("thunder") || desc.includes("storm")) {
      console.log("Matched: Rain");
      return "app-container rain";
    }

    // Priority 2: Snow (Description OR freezing temp)
    if (desc.includes("snow") || desc.includes("ice") || temp <= 0) {
      console.log("Matched: Snow");
      return "app-container snow";
    }

    // Priority 3: Haze/Mist/Smoke
    if (desc.includes("haze") || desc.includes("mist") || desc.includes("fog") || desc.includes("smoke") || desc.includes("dust")) {
      console.log("Matched: Haze");
      return "app-container haze";
    }

    // Priority 4: Clouds
    if (desc.includes("cloud") || desc.includes("overcast")) {
      console.log("Matched: Cloud");
      return "app-container cloud";
    }

    // Default: Sun/Clear
    console.log("Matched: Sun (Default)");
    return "app-container sun";
  };

  return (
    <div className={getWeatherClass()}>
      <div className="overlay"></div>

      <div className="main-content">
        <h2 className="app-logo">Weather App</h2>
        <SearchBox fetchWeather={fetchWeather} />
        <InfoBox info={weatherInfo} />
      </div>
    </div>
  );
}