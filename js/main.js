import { geocodeCity, fetchWeatherByLatLon } from "./api.js";
import { renderCurrent, renderForecast, renderChart } from "./ui.js";
import { setStatus } from "./utils.js";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");
const themeBtn = document.getElementById("themeBtn");

cityInput.addEventListener("keypress", (e)=>{
  if(e.key === "Enter") runCitySearch();
});

searchBtn.addEventListener("click", runCitySearch);
locationBtn.addEventListener("click", useMyLocation);

themeBtn.addEventListener("click", ()=>{
  document.body.classList.toggle("dark");
});

setStatus("Tip: Type a city and press Enter, or use your location.");

async function runCitySearch(){
  const city = cityInput.value.trim();
  if(!city){
    alert("Please enter a city name");
    return;
  }

  try{
    setStatus("Loading weather...");
    const place = await geocodeCity(city);
    const data = await fetchWeatherByLatLon(place.lat, place.lon);

    renderCurrent(`${place.name}${place.country ? ", " + place.country : ""}`, data);
    renderForecast(data);
    renderChart((data.hourly.temperature_2m || []).slice(0, 12));

    setStatus("Updated ✅");
  }catch(err){
    console.log(err);
    setStatus("");
    document.getElementById("current").innerHTML = "";
    document.getElementById("forecast").innerHTML = "";
    alert("City not found / API error. Try another city.");
  }
}

function useMyLocation(){
  if(!navigator.geolocation){
    alert("Geolocation not supported in your browser");
    return;
  }

  setStatus("Getting your location...");

  navigator.geolocation.getCurrentPosition(async (pos)=>{
    try{
      const lat = pos.coords.latitude;
      const lon = pos.coords.longitude;

      setStatus("Loading weather for your location...");
      const data = await fetchWeatherByLatLon(lat, lon);

      renderCurrent("Your Location", data);
      renderForecast(data);
      renderChart((data.hourly.temperature_2m || []).slice(0, 12));

      setStatus("Updated ✅");
    }catch(err){
      console.log(err);
      setStatus("");
      alert("Could not fetch weather for your location.");
    }
  }, ()=>{
    setStatus("");
    alert("Location access denied.");
  });
}