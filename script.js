let currentTemperature = 0;

let isCelsius = true;

const cityInput = document.getElementById("cityInput");

const searchButton = document.getElementById("searchButton");

searchButton.addEventListener("click", searchWeather);

const unitToggle = document.getElementById("unitToggle");

unitToggle.addEventListener("click", toggleUnit);

function toggleUnit() {

    const temperature = document.getElementById("temperature");

    if (isCelsius) {

        const fahrenheit = (currentTemperature * 9 / 5) + 32;

        temperature.textContent =
            "Temp: " + fahrenheit.toFixed(1) + "°F";
        minTemp1.textContent = "Temp: " + fahrenheit.toFixed(1) + "°F";
        maxTemp1.textContent = "Temp: " + fahrenheit.toFixed(1) + "°F";
        minTemp2.textContent = "Temp: " + fahrenheit.toFixed(1) + "°F";
        maxTemp2.textContent = "Temp: " + fahrenheit.toFixed(1) + "°F";
        minTemp3.textContent = "Temp: " + fahrenheit.toFixed(1) + "°F";
        maxTemp3.textContent = "Temp: " + fahrenheit.toFixed(1) + "°F";

        unitToggle.textContent = "°C";

        isCelsius = false;

    }

    else {

        temperature.textContent =
            "Temp: " + currentTemperature + "°C";

        minTemp1.textContent = "Temp: " + currentTemperature + "°C";
        maxTemp1.textContent = "Temp: " + currentTemperature + "°C";
        minTemp2.textContent = "Temp: " + currentTemperature + "°C";
        maxTemp2.textContent = "Temp: " + currentTemperature + "°C";
        minTemp3.textContent = "Temp: " + currentTemperature + "°C";
        maxTemp3.textContent = "Temp: " + currentTemperature + "°C";

        unitToggle.textContent = "°F";

        isCelsius = true;

    }

}

function searchWeather() {

    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name.");
        return;
    }

    fetchWeather(city);
}
async function fetchWeather(city) {

    const apiKey = "7cbb93e9de41fe803d4199d94069ea43";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);

        if (!response.ok) {
            alert("City not found.");
            return;
        }

        const data = await response.json();

        currentTemperature = data.main.temp;

        document.getElementById("cityName").textContent = "City: " + data.name;

        document.getElementById("temperature").textContent = "Temp: " + currentTemperature + (isCelsius ? "°C" : "°F");

        document.getElementById("weatherStatus").textContent = data.weather[0].main;

        document.getElementById("weatherIcon").src =`https://openweathermap.org/img/wn/${data.weather[0].icon}.png`;

        document.getElementById("weatherIcon").alt = data.weather[0].description;

        document.getElementById("humidity").textContent = "Humidity: " + data.main.humidity + "%";

        document.getElementById("windSpeed").textContent = "Wind Speed: " + data.wind.speed + " m/s";

        getPackingSuggestions(data);
        changeTheme(data);
        fetchForecast(city);

    }
    catch (error) {

        alert("Something went wrong.");

        console.log(error);

    }

}

function getPackingSuggestions(data) {

    document.getElementById("weatherCondition").textContent = "Weather Condition: " + data.weather[0].description;

    const packingList = document.getElementById("itemList");

    packingList.innerHTML = "";

    if (data.weather[0].main === "Rain" ||
        data.weather[0].main === "Drizzle" ||
        data.weather[0].main === "Thunderstorm") {

        packingList.innerHTML += "<li>☔ Pack an Umbrella</li>";
    }

    if (data.main.temp < 10) {

        packingList.innerHTML += "<li>🧥 Heavy Coat</li>";
        packingList.innerHTML += "<li>🧤 Gloves</li>";

    }

    if (data.main.temp > 30) {

        packingList.innerHTML += "<li>🩳 Light Clothing</li>";
        packingList.innerHTML += "<li>🧴 Sunscreen</li>";

    }

    if (data.main.humidity > 70) {

        packingList.innerHTML += "<li>👕 Breathable Fabrics</li>";

    }

    if (data.weather[0].main === "Snow") {

        packingList.innerHTML += "<li>🥾 Waterproof Boots</li>";

    }

}

function changeTheme(data) {

    const weather = data.weather[0].main;
    const temperature = data.main.temp;

    if (weather === "Clear" && temperature > 30) {

        document.documentElement.style.setProperty("--bg-color", "#FFD580");
        document.documentElement.style.setProperty("--accent-color", "#FF9800");

    }

    else if (weather === "Rain" || weather === "Drizzle" || weather === "Thunderstorm") {

        document.documentElement.style.setProperty("--bg-color", "#B0C4DE");
        document.documentElement.style.setProperty("--accent-color", "#4682B4");

    }

    else if (weather === "Snow") {

        document.documentElement.style.setProperty("--bg-color", "#E6F7FF");
        document.documentElement.style.setProperty("--accent-color", "#87CEEB");

    }

    else if (weather === "Clouds") {

        document.documentElement.style.setProperty("--bg-color", "#D3D3D3");
        document.documentElement.style.setProperty("--accent-color", "#808080");

    }

    else {

        document.documentElement.style.setProperty("--bg-color", "#F2F2F2");
        document.documentElement.style.setProperty("--accent-color", "#4CAF50");

    }
}

async function fetchForecast(city) {

    const apiKey = "7cbb93e9de41fe803d4199d94069ea43";

    const url =`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);

        if (!response.ok) {

            alert("Forecast not available.");
            return;

        }

        const data = await response.json();

        displayForecast(data);

    }

    catch(error){

        console.log(error);

    }

}

function displayForecast(data) {

    const days = [8, 16, 24];

    for (let i = 0; i < days.length; i++) {

        const forecast = data.list[days[i]];

        document.getElementById(`minTemp${i + 1}`).textContent =
            "Min: " + forecast.main.temp_min + "°C";

        document.getElementById(`maxTemp${i + 1}`).textContent =
            "Max: " + forecast.main.temp_max + "°C";

        document.getElementById(`forecast${i + 1}`).textContent =
            forecast.weather[0].main;

        document.getElementById(`forecastIcon${i + 1}`).src =
            `https://openweathermap.org/img/wn/${forecast.weather[0].icon}@2x.png`;

        document.getElementById(`forecastIcon${i + 1}`).alt =
            forecast.weather[0].description;

    }

}


