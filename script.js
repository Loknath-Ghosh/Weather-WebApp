const apiKey = "API_KEY";

let currentUnit = "metric"; // "metric" (°C) or "imperial" (°F)
let lastWeatherData = null;

// DOM Elements
const searchInput = document.getElementById("search-input-id");
const searchBtn = document.getElementById("search-btn");
const locationBtn = document.getElementById("location-btn");
const unitCBtn = document.getElementById("unit-c");
const unitFBtn = document.getElementById("unit-f");
const statusBanner = document.getElementById("status-banner");
const statusMessage = document.getElementById("status-message");
const statusIcon = document.getElementById("status-icon");
const statusClose = document.getElementById("status-close");
const particlesContainer = document.getElementById("weather-particles");

// ==========================================================================
// Animated Custom Weather SVG Illustrations
// ==========================================================================
const weatherSVGs = {
  ClearDay: `
    <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FEF08A"/>
          <stop offset="60%" stop-color="#FACC15"/>
          <stop offset="100%" stop-color="#F59E0B"/>
        </radialGradient>
      </defs>
      <g class="anim-spin" stroke="#FDE047" stroke-width="5" stroke-linecap="round">
        <line x1="90" y1="16" x2="90" y2="30"/>
        <line x1="90" y1="150" x2="90" y2="164"/>
        <line x1="16" y1="90" x2="30" y2="90"/>
        <line x1="150" y1="90" x2="164" y2="90"/>
        <line x1="38" y1="38" x2="48" y2="48"/>
        <line x1="132" y1="132" x2="142" y2="142"/>
        <line x1="142" y1="38" x2="132" y2="48"/>
        <line x1="48" y1="132" x2="38" y2="142"/>
      </g>
      <circle cx="90" cy="90" r="42" fill="url(#sunGlow)"/>
    </svg>`,

  ClearNight: `
    <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="moonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#F8FAFC"/>
          <stop offset="100%" stop-color="#94A3B8"/>
        </linearGradient>
      </defs>
      <circle cx="132" cy="48" r="3" fill="#E0E7FF"/>
      <circle cx="48" cy="52" r="2.5" fill="#E0E7FF"/>
      <circle cx="140" cy="112" r="2" fill="#E0E7FF"/>
      <path class="anim-cloud" d="M108 44C82 44 61 65 61 91C61 117 82 138 108 138C121 138 133 132 141 123C124 126 107 115 103 97C99 79 109 60 126 54C120 48 114 44 108 44Z" fill="url(#moonGrad)"/>
    </svg>`,

  Clouds: `
    <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="62" cy="64" r="24" fill="#FACC15"/>
      <g class="anim-cloud">
        <path d="M52 126H132C146.359 126 158 114.359 158 100C158 86.78 148.134 75.869 135.363 74.221C130.69 57.951 115.696 46 98 46C76.461 46 59 63.461 59 85C59 86.386 59.072 87.756 59.213 89.105C46.087 91.031 36 102.337 36 116C36 121.523 43.163 126 52 126Z" fill="#F1F5F9"/>
      </g>
    </svg>`,

  Rain: `
    <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g class="anim-cloud">
        <path d="M46 110H134C147.255 110 158 99.255 158 86C158 73.797 148.894 63.724 137.107 62.203C132.794 47.186 118.957 36.2 102.5 36.2C82.618 36.2 66.5 52.318 66.5 72.2C66.5 73.479 66.567 74.744 66.697 75.99C54.583 77.768 45.2 88.203 45.2 100.8C45.2 105.881 45.558 110 46 110Z" fill="#CBD5E1"/>
      </g>
      <g stroke="#38BDF8" stroke-width="5" stroke-linecap="round">
        <line class="anim-drop-1" x1="68" y1="122" x2="62" y2="142"/>
        <line class="anim-drop-2" x1="94" y1="122" x2="88" y2="142"/>
        <line class="anim-drop-3" x1="120" y1="122" x2="114" y2="142"/>
      </g>
    </svg>`,

  Thunderstorm: `
    <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g class="anim-cloud">
        <path d="M46 106H134C147.255 106 158 95.255 158 82C158 69.797 148.894 59.724 137.107 58.203C132.794 43.186 118.957 32.2 102.5 32.2C82.618 32.2 66.5 48.318 66.5 68.2C66.5 69.479 66.567 70.744 66.697 71.99C54.583 73.768 45.2 84.203 45.2 96.8C45.2 101.881 45.558 106 46 106Z" fill="#94A3B8"/>
      </g>
      <polygon class="anim-flash" points="96,104 78,132 92,132 84,158 114,124 98,124" fill="#FDE047"/>
    </svg>`,

  Snow: `
    <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g class="anim-cloud">
        <path d="M46 108H134C147.255 108 158 97.255 158 84C158 71.797 148.894 61.724 137.107 60.203C132.794 45.186 118.957 34.2 102.5 34.2C82.618 34.2 66.5 50.318 66.5 70.2C66.5 71.479 66.567 72.744 66.697 73.99C54.583 75.768 45.2 86.203 45.2 98.8C45.2 103.881 45.558 108 46 108Z" fill="#E2E8F0"/>
      </g>
      <g fill="#FFFFFF">
        <circle class="anim-drop-1" cx="66" cy="126" r="5"/>
        <circle class="anim-drop-2" cx="94" cy="130" r="5"/>
        <circle class="anim-drop-3" cx="122" cy="126" r="5"/>
      </g>
    </svg>`,

  Mist: `
    <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g class="anim-cloud" stroke="#E2E8F0" stroke-width="8" stroke-linecap="round">
        <line x1="36" y1="62" x2="132" y2="62" opacity="0.85"/>
        <line x1="48" y1="88" x2="148" y2="88"/>
        <line x1="32" y1="114" x2="124" y2="114" opacity="0.75"/>
        <line x1="56" y1="138" x2="136" y2="138" opacity="0.55"/>
      </g>
    </svg>`
};

// ==========================================================================
// Helper Functions
// ==========================================================================
function showStatus(message, isError = false) {
  statusMessage.textContent = message;
  statusBanner.classList.toggle("error", isError);
  statusIcon.className = isError ? "fa-solid fa-triangle-exclamation" : "fa-solid fa-circle-info";
  statusBanner.classList.remove("hidden");
}

function hideStatus() {
  statusBanner.classList.add("hidden");
}

function formatTemp(celsius) {
  if (currentUnit === "imperial") {
    return `${((celsius * 9) / 5 + 32).toFixed(1)}°F`;
  }
  return `${celsius.toFixed(1)}°C`;
}

function formatWind(mps) {
  if (currentUnit === "imperial") {
    return `${(mps * 2.237).toFixed(1)} mph`;
  }
  return `${mps.toFixed(2)} m/s`;
}

function formatUnixTime(unixSeconds, timezoneOffset = 0) {
  const date = new Date((unixSeconds + timezoneOffset) * 1000);
  const hours = date.getUTCHours();
  const minutes = date.getUTCMinutes().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  const displayHours = (hours % 12 || 12).toString().padStart(2, "0");
  return `${displayHours}:${minutes} ${ampm}`;
}

function getWindDescription(mps) {
  if (mps < 1.5) return "Calm air";
  if (mps < 5.5) return "Gentle breeze";
  if (mps < 10.8) return "Moderate wind";
  return "Strong gusts";
}

function getFeelsLikeNote(feelsC, actualC) {
  const diff = feelsC - actualC;
  if (diff >= 3) return "Feels warmer due to humidity";
  if (diff <= -3) return "Wind chill makes it cooler";
  return "Matches actual temperature";
}

function spawnParticles(type) {
  particlesContainer.innerHTML = "";
  if (type === "rain") {
    for (let i = 0; i < 38; i++) {
      const drop = document.createElement("span");
      drop.className = "rain-drop";
      drop.style.left = `${Math.random() * 100}%`;
      drop.style.animationDuration = `${0.65 + Math.random() * 0.55}s`;
      drop.style.animationDelay = `${Math.random() * 1.5}s`;
      particlesContainer.appendChild(drop);
    }
  } else if (type === "snow") {
    for (let i = 0; i < 30; i++) {
      const flake = document.createElement("span");
      flake.className = "snow-flake";
      const size = 4 + Math.random() * 5;
      flake.style.width = `${size}px`;
      flake.style.height = `${size}px`;
      flake.style.left = `${Math.random() * 100}%`;
      flake.style.animationDuration = `${4 + Math.random() * 4}s`;
      flake.style.animationDelay = `${Math.random() * 4}s`;
      particlesContainer.appendChild(flake);
    }
  }
}

function applyThemeAndIllustration(condition, iconCode = "01d") {
  const isNight = iconCode.endsWith("n");
  document.body.className = "";

  let svgKey = "ClearDay";
  let particleType = "none";

  switch (condition) {
    case "Clear":
      document.body.classList.add(isNight ? "theme-clear-night" : "theme-clear-day");
      svgKey = isNight ? "ClearNight" : "ClearDay";
      break;
    case "Clouds":
      document.body.classList.add("theme-clouds");
      svgKey = "Clouds";
      break;
    case "Rain":
    case "Drizzle":
      document.body.classList.add("theme-rain");
      svgKey = "Rain";
      particleType = "rain";
      break;
    case "Thunderstorm":
    case "Squall":
    case "Tornado":
      document.body.classList.add("theme-thunderstorm");
      svgKey = "Thunderstorm";
      particleType = "rain";
      break;
    case "Snow":
      document.body.classList.add("theme-snow");
      svgKey = "Snow";
      particleType = "snow";
      break;
    default:
      document.body.classList.add("theme-mist");
      svgKey = "Mist";
      break;
  }

  document.getElementById("weather-illustration").innerHTML = weatherSVGs[svgKey];
  spawnParticles(particleType);
}

// ==========================================================================
// Render Weather Data
// ==========================================================================
function updateWeatherUI(data) {
  lastWeatherData = data;
  hideStatus();

  const tempC = data.main.temp;
  const feelsC = data.main.feels_like;
  const tempMinC = data.main.temp_min ?? tempC - 2;
  const tempMaxC = data.main.temp_max ?? tempC + 2;
  const humidity = data.main.humidity;
  const windMps = data.wind.speed;
  const pressure = data.main.pressure ?? 1012;
  const visibilityKm = ((data.visibility ?? 10000) / 1000).toFixed(1);
  const condition = data.weather[0].main;
  const description = data.weather[0].description || condition;
  const iconCode = data.weather[0].icon || "01d";
  const tzOffset = data.timezone ?? 0;

  document.getElementById("city-name").textContent = data.name;
  document.getElementById("country-badge").textContent = data.sys?.country || "--";
  document.getElementById("date-time").textContent = new Date().toLocaleString(undefined, {
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit"
  });

  document.getElementById("temperature-value").textContent = formatTemp(tempC);
  document.getElementById("weather-condition-badge").textContent = description;
  document.getElementById("temp-max").textContent = formatTemp(tempMaxC);
  document.getElementById("temp-min").textContent = formatTemp(tempMinC);

  document.getElementById("feels-like-para").textContent = formatTemp(feelsC);
  document.getElementById("feels-like-note").textContent = getFeelsLikeNote(feelsC, tempC);

  document.getElementById("humidity-para").textContent = `${humidity}%`;
  document.getElementById("humidity-bar-fill").style.width = `${Math.min(100, Math.max(0, humidity))}%`;

  document.getElementById("wind-speed-para").textContent = formatWind(windMps);
  document.getElementById("wind-dir-note").textContent = getWindDescription(windMps);

  document.getElementById("pressure-para").textContent = `${pressure} hPa`;
  document.getElementById("visibility-para").textContent = `${visibilityKm} km`;

  if (data.sys?.sunrise && data.sys?.sunset) {
    document.getElementById("sunrise-para").textContent = formatUnixTime(data.sys.sunrise, tzOffset);
    document.getElementById("sunset-para").textContent = formatUnixTime(data.sys.sunset, tzOffset);
  }

  applyThemeAndIllustration(condition, iconCode);
}

// ==========================================================================
// API Fetching (City & Coordinates)
// ==========================================================================
async function fetchWeather(url) {
  if (!apiKey || apiKey === "API_KEY") {
    showStatus("Add your OpenWeatherMap API key in script.js to fetch live weather data.", false);
    return;
  }

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(response.status === 404 ? "City not found. Please check the spelling." : "Unable to fetch weather data.");
    }
    const data = await response.json();
    updateWeatherUI(data);
  } catch (error) {
    showStatus(error.message, true);
  }
}

function fetchWeatherByCity(city) {
  const trimmed = city.trim();
  if (!trimmed) {
    showStatus("Please enter a city name to search.", true);
    return;
  }
  fetchWeather(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(trimmed)}&appid=${apiKey}&units=metric`);
}

function fetchWeatherByCoords(lat, lon) {
  fetchWeather(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`);
}

function requestCurrentLocation() {
  if (!navigator.geolocation) {
    showStatus("Geolocation is not supported by your browser.", true);
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (pos) => fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude),
    () => showStatus("Location access denied. Search for a city above instead.", false)
  );
}

// ==========================================================================
// Event Listeners
// ==========================================================================
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    fetchWeatherByCity(searchInput.value);
  }
});

searchBtn.addEventListener("click", () => {
  fetchWeatherByCity(searchInput.value);
});

locationBtn.addEventListener("click", requestCurrentLocation);
statusClose.addEventListener("click", hideStatus);

document.querySelectorAll(".city-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const city = chip.dataset.city;
    searchInput.value = city;
    fetchWeatherByCity(city);
  });
});

unitCBtn.addEventListener("click", () => {
  if (currentUnit === "metric") return;
  currentUnit = "metric";
  unitCBtn.classList.add("active");
  unitFBtn.classList.remove("active");
  if (lastWeatherData) updateWeatherUI(lastWeatherData);
});

unitFBtn.addEventListener("click", () => {
  if (currentUnit === "imperial") return;
  currentUnit = "imperial";
  unitFBtn.classList.add("active");
  unitCBtn.classList.remove("active");
  if (lastWeatherData) updateWeatherUI(lastWeatherData);
});

// ==========================================================================
// Initial Load
// ==========================================================================
window.addEventListener("load", () => {
  // Render initial preview illustration immediately
  applyThemeAndIllustration("Clear", "01d");

  if (apiKey && apiKey !== "API_KEY") {
    requestCurrentLocation();
  } else {
    showStatus("Showing sample preview for Kolkata. Add your OpenWeatherMap API key in script.js for live weather.", false);
  }
});
