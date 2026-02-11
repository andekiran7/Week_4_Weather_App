class WeatherService {
    constructor() {
        this.cache = new Map();
        this.cacheDuration = 10 * 60 * 1000;
    }

    async getCurrentWeather(city) {
        const url = `${CONFIG.BASE_URL}/weather?q=${city}&units=metric&appid=${CONFIG.API_KEY}`;
        return this.fetchData(url);
    }

    async getForecast(city) {
        const url = `${CONFIG.BASE_URL}/forecast?q=${city}&units=metric&appid=${CONFIG.API_KEY}`;
        return this.fetchData(url);
    }

    async fetchData(url) {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("City not found or API error");
        }
        return await response.json();
    }
}
