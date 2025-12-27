const weatherBox = document.getElementById("weather");
const forecastBox = document.getElementById("forecast");

function toggleTheme() {
    document.body.classList.toggle("dark");
}

async function fetchWeather(lat, lon, place = "Your Location") {
    const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=temperature_2m_max&timezone=auto`
    );
    const data = await res.json();

    const temp = data.current_weather.temperature;
    const wind = data.current_weather.windspeed;

    weatherBox.innerHTML = `
        <h2>${place}</h2>
        <div class="temp">${temp}°C</div>
        <p>💨 ${wind} km/h</p>
    `;

    forecastBox.innerHTML = "";
    data.daily.time.slice(0,5).forEach((day, i) => {
        forecastBox.innerHTML += `
            <div class="day">
                <p>${day.slice(5)}</p>
                <strong>${data.daily.temperature_2m_max[i]}°</strong>
            </div>
        `;
    });
}

async function getWeatherByCity() {
    const city = document.getElementById("cityInput").value;
    if (!city) return;

    const geo = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
    );
    const geoData = await geo.json();
    if (!geoData.results) return;

    const { latitude, longitude, name, country } = geoData.results[0];
    fetchWeather(latitude, longitude, `${name}, ${country}`);
}

function getLocationWeather() {
    navigator.geolocation.getCurrentPosition(pos => {
        fetchWeather(pos.coords.latitude, pos.coords.longitude);
    });
}
