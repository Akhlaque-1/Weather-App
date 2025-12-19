const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const currentWeather = document.getElementById("currentWeather");
const loader = document.getElementById("loader");
const toggleTheme = document.getElementById("toggleTheme");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) getWeather(city);
});

toggleTheme.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

function showLoader() {
  loader.classList.remove("d-none");
}
function hideLoader() {
  loader.classList.add("d-none");
}

function changeBackground(condition) {
  document.body.classList.remove("clear", "rain", "snow", "storm");

  if (condition.includes("Clear")) document.body.classList.add("clear");
  else if (condition.includes("Rain")) document.body.classList.add("rain");
  else if (condition.includes("Snow")) document.body.classList.add("snow");
  else if (condition.includes("Thunder")) document.body.classList.add("storm");
}

async function getWeather(city) {
  showLoader();
  currentWeather.innerHTML = "";

  try {
    const res = await fetch(`/api/getWeather?city=${city}`);
    const data = await res.json();

    hideLoader();

    if (data.cod !== 200) {
      currentWeather.innerHTML = `<p class="text-danger">City not found!</p>`;
      return;
    }

    changeBackground(data.weather[0].main);

    currentWeather.innerHTML = `
      <h3>${data.name}, ${data.sys.country}</h3>
      <img class="weather-icon" src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png"/>
      <h2>${data.main.temp}°C</h2>
      <p>${data.weather[0].description}</p>
      <p>Feels like: ${data.main.feels_like}°C</p>
      <p>Humidity: ${data.main.humidity}%</p>
      <p>Wind: ${data.wind.speed} m/s</p>
    `;
  } catch (err) {
    hideLoader();
    currentWeather.innerHTML = `<p class="text-danger">Error loading weather</p>`;
  }
}
