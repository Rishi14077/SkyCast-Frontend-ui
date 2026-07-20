import { useState } from 'react';

export default function Home() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);

  const fetchWeather = async () => {
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.NEXT_PUBLIC_WEATHER_API_KEY}&units=metric`);
    setWeather(await res.json());
  };

  return (
    <div>
      <h1>Weather Dashboard</h1>
      <input value={city} onChange={e => setCity(e.target.value)} placeholder="Enter city" />
      <button onClick={fetchWeather}>Search</button>
      {weather && <p>{weather.name}: {weather.main?.temp}°C</p>}
    </div>
  );
}
