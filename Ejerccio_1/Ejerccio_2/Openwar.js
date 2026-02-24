const inputBox = document.querySelector(".search-bar input");
const searchBtn = document.querySelector(".search-bar button");
const weatherIcon = document.querySelector(".weather-icon");
const weather = document.querySelector(".weather");
const errorMessage = document.querySelector(".error");

async function checkWeather(city) {
    const apiKey = 'd60224ca8d66c141509c7da8fb573e81';
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(apiUrl);
    const data = await response.json();

    console.log(data);

    if (data.cod === '404') {
        errorMessage.style.display = 'block';
        weather.style.display = 'none';
        return;
    }

    errorMessage.style.display = 'none';
    updateWeatherUI(data);
}

function updateWeatherUI(data) {
    document.querySelector('.temp').innerHTML = `${Math.round(data.main.temp)}&deg;C`;
    document.querySelector('.city').innerHTML = data.name;
    document.querySelector('.humidity').innerHTML = `${data.main.humidity}%`;
    document.querySelector('.wind').innerHTML = `${data.wind.speed} km/h`;

    const weatherIcons = {
        Clear: 'images/clear.png',
        Snow: 'images/snow.png',
        Rain: 'images/rain.png',
        Clouds: 'images/clouds.png'
    };

    weatherIcon.src = weatherIcons[data.weather[0].main] || 'images/rain.png';

    weather.style.display = 'block';
}

searchBtn.addEventListener('click', () => {
    checkWeather(inputBox.value);
})