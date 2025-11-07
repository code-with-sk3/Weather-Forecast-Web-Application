async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const apiKey = "3d6406601ad030ea05390d857faa07f2"; // Replace with your OpenWeatherMap API key
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  const weatherDiv = document.getElementById("weatherResult");
  weatherDiv.innerHTML = "Loading...";

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod === 200) {
      weatherDiv.innerHTML = `
        <h3>${data.name}, ${data.sys.country}</h3>
        <p>🌡 Temperature: ${data.main.temp} °C</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌬 Wind Speed: ${data.wind.speed} m/s</p>
        <p>☁ Weather: ${data.weather[0].description}</p>
      `;
    } else {
      weatherDiv.innerHTML = "City not found!";
    }
  } catch (error) {
    weatherDiv.innerHTML = "Error fetching data.";
  }
}