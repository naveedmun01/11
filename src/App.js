import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const App = () => {
  const [weather, setWeather] = useState(null);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      axios.get(`https://api.openweathermap.org/data/2.5/weather?lat=${coords.latitude}&lon=${coords.longitude}&appid=f4a84dce793432f2df171ece248115d9&units=metric`)
        .then(res => setWeather(res.data))
        .catch(err => console.error(err));
    });
  }, []);

  const getBackground = () => {
    if (!weather) return "";
    const temp = weather.main.temp;
    const main = weather.weather[0].main.toLowerCase();
    if (main.includes("rain")) return "rainy";
    if (main.includes("cloud")) return "cloudy";
    if (main.includes("clear")) return "sunny";
    if (main.includes("snow")) return "snowy";
    return temp > 30 ? "hot" : temp < 10 ? "cold" : "mild";
  };

  return (
    <div className={`app ${theme} ${getBackground()}`}>
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Toggle {theme === "light" ? "Dark" : "Light"} Mode
      </button>
      {weather ? (
        <div className="weather">
          <h1>{weather.name}</h1>
          <h2>{Math.round(weather.main.temp)}°C</h2>
          <p>{weather.weather[0].description}</p>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default App;