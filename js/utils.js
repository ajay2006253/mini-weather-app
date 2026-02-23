export function setStatus(text){
  const el = document.getElementById("status");
  el.textContent = text || "";
}

export function formatTimeHHMM(isoString){
  if(!isoString) return "--:--";
  const parts = isoString.split("T");
  return parts[1] ? parts[1].slice(0,5) : "--:--";
}

export function dayLabelFromISO(isoString){
  const d = new Date(isoString);
  const days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  return days[d.getDay()];
}

export function weatherCodeToInfo(code){
  if (code === 0) return { icon:"☀️", text:"Clear Sky", theme:"sun" };
  if (code >= 1 && code <= 3) return { icon:"☁️", text:"Cloudy", theme:"cloud" };
  if (code >= 45 && code <= 48) return { icon:"🌫️", text:"Fog", theme:"cloud" };
  if (code >= 51 && code <= 67) return { icon:"🌦️", text:"Drizzle", theme:"rain" };
  if (code >= 71 && code <= 77) return { icon:"❄️", text:"Snow", theme:"snow" };
  if (code >= 80 && code <= 82) return { icon:"🌧️", text:"Rain Showers", theme:"rain" };
  if (code >= 95 && code <= 99) return { icon:"⛈️", text:"Thunderstorm", theme:"storm" };
  return { icon:"🌤️", text:"Weather", theme:"sun" };
}

export function applyBackgroundTheme(theme){
  const body = document.body;
  const dark = body.classList.contains("dark");

  const themes = {
    sun: dark ? ["#111827", "#374151"] : ["#4e73df", "#1cc88a"],
    cloud: dark ? ["#0f172a", "#334155"] : ["#bdc3c7", "#2c3e50"],
    rain: dark ? ["#0b1220", "#1f3b57"] : ["#2c3e50", "#4ca1af"],
    snow: dark ? ["#111827", "#4b5563"] : ["#83a4d4", "#b6fbff"],
    storm: dark ? ["#020617", "#1f2937"] : ["#232526", "#414345"],
  };

  const [a,b] = themes[theme] || themes.sun;
  body.style.background = `linear-gradient(135deg, ${a}, ${b})`;
}