const map = L.map("map").setView([49.0, 31.4], 6);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
}).addTo(map);


function updateWeatherPanel(city, weather) {

    const temp = weather.current.temperature_2m;

    const weatherDescriptions = {
    0: "☀️ Ясно",
    1: "🌤️ Переважно ясно",
    2: "⛅ Мінлива хмарність",
    3: "☁️ Хмарно",
    45: "🌫️ Туман",
    48: "🌫️ Туман",
    51: "🌦️ Мряка",
    61: "🌧️ Дощ",
    71: "❄️ Сніг",
    95: "⛈️ Гроза"
    };
    
const weatherText =
    weatherDescriptions[weather.current.weather_code] || "🌍 Невідомо";
    const max = weather.daily.temperature_2m_max[0];
    const min = weather.daily.temperature_2m_min[0];

    const dates = weather.daily.time;
    const maxTemps = weather.daily.temperature_2m_max;
    const minTemps = weather.daily.temperature_2m_min;

    let forecast = "";


    for (let i = 0; i < dates.length; i++) {

    const date = new Date(dates[i]);

    const formattedDate = date.toLocaleDateString("uk-UA", {
        weekday: "short",
        day: "numeric",
        month: "short"
    });

    forecast += `
        <div class="forecast-day">

            <span>${formattedDate}</span>

            <span>
                ↑ ${maxTemps[i]}°
                &nbsp;
                ↓ ${minTemps[i]}°
            </span>

        </div>
    `;

}


    document.getElementById("weather-info").innerHTML = `

        <h2>📍 ${city.name}</h2>

        <h1>${temp}°C</h1>
        <p>${weatherText}</p>

        <p>
            ↑ ${max}°C
            &nbsp;&nbsp;&nbsp;
            ↓ ${min}°C
        </p>

        <hr>

        <h3>Прогноз на 7 днів</h3>

        ${forecast}

    `;

}


async function showCities() {

    const cities = await loadCities();

    for (const city of cities) {

        const weather = await loadWeather(city.lat, city.lon);

        L.marker([city.lat, city.lon])
            .addTo(map)
            .on("click", () => {
                updateWeatherPanel(city, weather);
            });

    }

}

showCities();