class WeatherUI {
    constructor() {
        this.currentWeatherEl = document.getElementById("currentWeather");
        this.forecastEl = document.getElementById("forecast");
        this.unit = "celsius";
    }

    displayCurrentWeather(data) {
        this.currentWeatherEl.innerHTML = `
            <div class="card">
                <h2>${data.name}, ${data.sys.country}</h2>
                <p>🌡 Temperature: ${Math.round(data.main.temp)}°C</p>
                <p>☁ Condition: ${data.weather[0].description}</p>
                <p>💧 Humidity: ${data.main.humidity}%</p>
                <p>🌬 Wind: ${data.wind.speed} m/s</p>
            </div>
        `;
    }

    displayForecast(data) {
        let html = "<h3>5-Day Forecast</h3><div class='forecast'>";
        data.list.slice(0, 5).forEach(item => {
            html += `
                <div class="forecast-card">
                    <p>${new Date(item.dt_txt).toDateString()}</p>
                    <p>${Math.round(item.main.temp)}°C</p>
                </div>
            `;
        });
        html += "</div>";
        this.forecastEl.innerHTML = html;
    }

    showError(msg) {
        this.currentWeatherEl.innerHTML = `<p class="error">${msg}</p>`;
    }
}
