const weatherService = new WeatherService();
const ui = new WeatherUI();

document.getElementById("searchBtn").addEventListener("click", async () => {
    const city = document.getElementById("searchInput").value;

    try {
        Storage.saveCity(city);
        const weather = await weatherService.getCurrentWeather(city);
        const forecast = await weatherService.getForecast(city);

        ui.displayCurrentWeather(weather);
        ui.displayForecast(forecast);
    } catch (error) {
        ui.showError(error.message);
    }
});

// Load last searched city
const lastCity = Storage.getCity();
if (lastCity) {
    document.getElementById("searchInput").value = lastCity;
}
