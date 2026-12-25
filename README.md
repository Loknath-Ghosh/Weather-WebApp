# 🌦️ Atmos — Weather WebApp

A modern, responsive, glassmorphic weather web application built using **HTML5, CSS3, and vanilla JavaScript**. It retrieves real-time weather information using the OpenWeatherMap API, featuring automatic geolocation, dynamic atmospheric themes, animated SVG weather illustrations, and ambient particle effects.

---

## ✨ Features

*   🔍 **Global City Search & Quick Explore:** Search any city worldwide using the search bar (via `Enter` or the search button) or click quick-explore city chips (`Kolkata`, `London`, `Tokyo`, `New York`, `Paris`).
*   📍 **Geolocation Support:** Automatically detects your current location on load (when an API key is configured) or on demand via the **Locate** button.
*   🌡️ **Unit Toggle (°C / °F):** Switch seamlessly between Metric (`°C`, `m/s`) and Imperial (`°F`, `mph`) units without re-fetching data.
*   📊 **Comprehensive Weather Metrics:**
    *   **Current Temperature & Range:** Live temperature with daily high/low (`temp_max` / `temp_min`) and condition badge.
    *   **Feels Like:** Apparent temperature with contextual comfort notes.
    *   **Humidity:** Relative humidity percentage with an animated progress bar.
    *   **Wind Speed:** Wind velocity with descriptive wind intensity (`Calm air`, `Gentle breeze`, `Moderate wind`, `Strong gusts`).
    *   **Atmospheric Pressure:** Current barometric pressure in `hPa`.
    *   **Visibility:** Current visibility distance in `km`.
    *   **Sun Cycle:** Local Sunrise and Sunset times adjusted for the city's timezone.
*   🎨 **Dynamic Atmospheric Themes & Animated SVGs:** Background gradients, glowing ambient orbs, particle effects (raindrops & snowflakes), and custom animated inline SVG illustrations adapt automatically to the weather condition (`Clear Day`, `Clear Night`, `Clouds`, `Rain`, `Drizzle`, `Thunderstorm`, `Snow`, `Mist/Haze/Fog`).
*   🔔 **Inline Status Banner:** Clean, dismissible status and error notifications instead of blocking browser alerts.
*   📱 **Fully Responsive Layout:** Adapts cleanly across desktop, tablet, and mobile viewports using CSS Grid and Flexbox.
*   🖋️ **Modern Typography & Glassmorphism:** Styled with *Outfit* and *Plus Jakarta Sans* fonts over frosted-glass cards (`backdrop-filter: blur`).

---

## 🛠️ Tech Stack

*   **Structure:** HTML5
*   **Styling:** CSS3 (CSS Variables, Flexbox, CSS Grid, Glassmorphism, Keyframe Animations, Media Queries)
*   **Logic & API:** Vanilla JavaScript (ES6+ `fetch`, `async/await`, Geolocation API, Dynamic SVG & Particle Rendering)
*   **Weather API:** [OpenWeatherMap Current Weather API](https://openweathermap.org/current)
*   **Icons:** [Font Awesome v6.5.1](https://fontawesome.com/) & Custom Animated Inline SVGs

---

## 📁 Directory Structure

```text
Weather-WebApp/
├── index.html          # Semantic HTML5 structure & weather cards
├── style.css           # Glassmorphic UI, dynamic weather themes, animations & responsive styles
├── script.js           # OpenWeatherMap API fetch, unit conversion, SVG & particle rendering
└── README.md           # Project documentation
```

---

## 🚀 Setup & Local Installation

### 1. Clone or Download the Project
```bash
git clone https://github.com/your-username/Weather-WebApp.git
cd Weather-WebApp
```

### 2. Configure Your API Key
1. Go to [OpenWeatherMap](https://openweathermap.org/) and sign up for a free account.
2. Generate an API Key from your account dashboard.
3. Open `script.js` and replace `"API_KEY"` on line 1 with your key:
   ```javascript
   const apiKey = "YOUR_OPENWEATHERMAP_API_KEY";
   ```

### 3. Run the App
Because the **Geolocation API** requires a secure context (`localhost` or `https`), run the app using a local server:

*   **Option A: VS Code Live Server (Recommended)**
    1. Install the **Live Server** extension in VS Code.
    2. Right-click `index.html` and select **"Open with Live Server"**.
    3. Open `http://127.0.0.1:5500` in your browser.

*   **Option B: Python HTTP Server**
    ```bash
    python -m http.server 5500
    ```
    Then visit `http://localhost:5500` in your browser.

---

## 📝 License

This project is open-source. Feel free to use, modify, and distribute it as you see fit.
