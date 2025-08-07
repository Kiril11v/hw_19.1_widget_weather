const apiKey = '28bafd2789d80462e678148800a2b31b';
const city = 'Warsaw';

async function getWeather() {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}
        &units=metric&lang=en&appid=${apiKey}`) // ожидаем запрос с определеным ключом и городом
    const data = await response.json() // ожидаем именно строку
    
    const date = new Date();
    const hours = date.getHours() % 12 || 12;
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const amPm = date.getHours() >= 12 ? 'PM' : 'AM';
    

    const widget = document.querySelector('#weather-widget');
    widget.innerHTML = 
        `<h2>${city}</h2>
        <h3>${date.toDateString()}</h3>
        <p><strong>${hours}:${minutes} ${amPm}</strong></p>
        <p>🌡 Temperature: ${data.main.temp}°C</p>
        <p>🤔 Feels like: ${data.main.feels_like}°C</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>📊 Pressure: ${data.main.pressure} hPa</p>
        <p>💨 Wind: ${data.wind.speed} km/h</p>
        <p>🌤 Weather: ${(data.weather[0].description)}</p>
        `
    
}

getWeather();