import { formatTimeHHMM, dayLabelFromISO, weatherCodeToInfo, applyBackgroundTheme } from "./utils.js";

let chartInstance = null;

export function renderCurrent(cityName, data){
  const currentEl = document.getElementById("current");

  const cw = data.current_weather;
  const { icon, text, theme } = weatherCodeToInfo(cw.weathercode);

  const humidity = data.hourly?.relativehumidity_2m?.[0];
  const pressure = data.hourly?.surface_pressure?.[0];

  const sunrise = formatTimeHHMM(data.daily?.sunrise?.[0]);
  const sunset = formatTimeHHMM(data.daily?.sunset?.[0]);
  const maxT = data.daily?.temperature_2m_max?.[0];
  const minT = data.daily?.temperature_2m_min?.[0];

  applyBackgroundTheme(theme);

  currentEl.innerHTML = `
    <div class="wx-icon">${icon}</div>
    <div>
      <h3>${cityName}</h3>
      <div class="meta">
        <span class="pill">Condition: <b>${text}</b></span>
        <span class="pill">🌡 ${cw.temperature}°C</span>
        <span class="pill">💨 ${cw.windspeed} km/h</span>
        <span class="pill">💧 Humidity: ${humidity ?? "—"}%</span>
        <span class="pill">📟 Pressure: ${pressure ?? "—"} hPa</span>
        <span class="pill">🔺 Max: ${maxT ?? "—"}°C</span>
        <span class="pill">🔻 Min: ${minT ?? "—"}°C</span>
        <span class="pill">🌅 Sunrise: ${sunrise}</span>
        <span class="pill">🌇 Sunset: ${sunset}</span>
      </div>
    </div>
  `;
}

export function renderForecast(data){
  const el = document.getElementById("forecast");
  const days = data.daily?.time || [];
  const maxs = data.daily?.temperature_2m_max || [];
  const mins = data.daily?.temperature_2m_min || [];

  let html = "";
  for(let i=1; i<=5; i++){
    html += `
      <div class="fcard">
        <div class="fday">${dayLabelFromISO(days[i])}</div>
        <div class="ftemps">
          <span>🔺 ${maxs[i]}°</span>
          <span>🔻 ${mins[i]}°</span>
        </div>
      </div>
    `;
  }

  el.innerHTML = html;
}

export function renderChart(hourlyTemps){
  const ctx = document.getElementById("tempChart");

  if(chartInstance){
    chartInstance.destroy();
  }

  chartInstance = new Chart(ctx, {
    type: "line",
    data: {
      labels: hourlyTemps.map((_, i) => `Hr ${i+1}`),
      datasets: [{
        label: "Temperature (°C)",
        data: hourlyTemps,
        borderColor: "orange",
        fill: false,
        tension: 0.25
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: true }
      },
      scales: {
        y: { ticks: { callback: (v)=> `${v}°` } }
      }
    }
  });
}