const apiKey = "3580bc6786f6a1f4667723d6947808e9"; // Replace with your OpenWeatherMap API key

document.getElementById("searchBtn").addEventListener("click", getWeather);
document.getElementById("cityInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") getWeather();
});

window.onload = () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition, showError);
    }
};

function showPosition(position) {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;
    fetchWeatherByCoords(lat, lon);
}

function showError(error) {
    console.log("Location access denied or unavailable.");
}

function fetchWeatherByCoords(lat, lon) {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    fetchWeather(url);
}

function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    if (!city) {
        alert("Enter a city name");
        return;
    }
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    fetchWeather(url);
}

function fetchWeather(url) {
    fetch(url)
        .then(res => {
            if (!res.ok) throw new Error("City not found");
            return res.json();
        })
        .then(data => displayWeather(data))
        .catch(err => alert(err.message));
}

function displayWeather(data) {
    document.getElementById("cityName").textContent = `${data.name}, ${data.sys.country}`;
    document.getElementById("temp").textContent = `${data.main.temp}°C`;
    document.getElementById("description").textContent = data.weather[0].description;
    document.getElementById("humidity").textContent = data.main.humidity;
    document.getElementById("wind").textContent = data.wind.speed;
    document.getElementById("feels").textContent = data.main.feels_like;
    document.getElementById("sunrise").textContent = formatTime(data.sys.sunrise);
    document.getElementById("sunset").textContent = formatTime(data.sys.sunset);

    document.getElementById("weatherIcon").src = 
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

    setDynamicBackground(data.weather[0].main.toLowerCase());

    document.getElementById("weatherResult").classList.remove("hidden");
}

function formatTime(unix) {
    const date = new Date(unix * 1000);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function setDynamicBackground(condition) {
    let bg;
    switch (condition) {
        case 'clear':
            bg = "url('images/clear.jpg')";
            break;
        case 'clouds':
            bg = "url('images/cloudy.jpg')";
            break;
        case 'rain':
            bg = "url('images/rain.jpg')";
            break;
        case 'snow':
            bg = "url('images/snow.jpg')";
            break;
        default:
            bg = "url('images/default.jpg')";
    }
    document.body.style.backgroundImage = bg;
}
