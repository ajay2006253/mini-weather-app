export async function geocodeCity(city){
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
  const res = await fetch(url);
  const data = await res.json();

  if(!data.results || data.results.length === 0){
    throw new Error("City not found");
  }

  const r = data.results[0];
  return {
    name: r.name,
    lat: r.latitude,
    lon: r.longitude,
    country: r.country || ""
  };
}

export async function fetchWeatherByLatLon(lat, lon){
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    `&current_weather=true` +
    `&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset` +
    `&hourly=temperature_2m,relativehumidity_2m,surface_pressure` +
    `&timezone=auto`;

  const res = await fetch(url);
  if(!res.ok) throw new Error("Weather API error");
  return await res.json();
}