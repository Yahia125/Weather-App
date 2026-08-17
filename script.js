// Weather App

const cityInput = document.getElementById("city-input");
const SearchBtn = document.getElementById("search-btn");
const city = document.getElementById("city");
const icon = document.getElementById("icon");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");

let code = 0;

async function search() {
    let cityName = cityInput.value.trim();

    
    if (cityName === "") {
        alert("Please enter a city name!");
        return;
    }

    try {
        let response1 = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${cityName}`);
        if (!response1.ok) throw new Error("Error fetching location data");

        let data1 = await response1.json();


        if (!data1.results || data1.results.length === 0) {
            throw new Error("City not found. Please check the spelling!");
        }

        let latitude = data1.results[0].latitude;
        let longitude = data1.results[0].longitude;

        let response2 = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`);
        if (!response2.ok) throw new Error("Unable to get weather data!");

        let data2 = await response2.json();

        let weatherCode = data2.current.weather_code;
        getWeatherDescription(weatherCode);

        city.textContent = data1.results[0].name;
        temperature.textContent = `${Math.round(data2.current.temperature_2m)}°C`;
        humidity.textContent = `${data2.current.relative_humidity_2m}%`;
        wind.textContent = `${data2.current.wind_speed_10m} km/h`;

    } catch (error) {

        alert(error.message);
        console.error(error);
    }
}

cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") search();
});

function getWeatherDescription(codeOfWeather) {
    if (codeOfWeather === 0) {
        icon.textContent = "☀️"; 
        description.textContent = "Clear sky";
    } else if (codeOfWeather >= 1 && codeOfWeather <= 3) {
        icon.textContent = "⛅"; 
        description.textContent = "Partly cloudy";
    } else if (codeOfWeather >= 45 && codeOfWeather <= 48) {
        icon.textContent = "🌫️"; 
        description.textContent = "Foggy";
    } else if (codeOfWeather >= 51 && codeOfWeather <= 67) {
        icon.textContent = "🌧️"; 
        description.textContent = "Rain";
    } else if (codeOfWeather >= 95) {
        icon.textContent = "⛈️"; 
        description.textContent = "Thunderstorm";
    } else {
        icon.textContent = "🌡️"; 
        description.textContent = "Variable weather";
    }
}



