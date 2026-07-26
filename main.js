const day1Day = document.getElementById("day1-day");
const day1Date = document.getElementById("day1Date");
const day2Date = document.querySelector(".day2-date");
const day3Date = document.querySelector(".day3-date");
const day1C = document.querySelector("h1")
const day1WeatherIcon = document.querySelector(".weather-icon1");
const day1Condition = document.getElementById("weather-desc1");
const day2C = document.getElementById("day2C");
const day2RnadNum = document.getElementById("randomNumber1");
const day2WeatherIcon = document.querySelector(".weather-icon2");
const day2Condition = document.getElementById("day2Condition")
const day3C = document.getElementById("day3C");
const day3RnadNum = document.getElementById("randomNumber3");
const day3WeatherIcon = document.querySelector(".weather-icon3");
const day3Condition = document.getElementById("day3Condition")
const inputLocation = document.getElementById("input-location");
const locationName = document.querySelector(".location")
const formTag = document.querySelector("form");
const hamburgerMenu = document.querySelector(".hamburger-menu");
const menuList = document.querySelector(".right-nav");


async function getWeather(city="Cairo") {
  const response = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=968a33420e36480e95e170124262307&q=${city}&days=3`
  );

  const data = await response.json();
  console.log(data);
  const months = ["january","february","march","april","may","june","july","august","september","october","november","december"];
  const days = ["sunday","monday","tuesday","wednesday","thursday","friday","saturday"];

  const today = new Date();
  const tomorrow = new Date();
  const afterTomorrow = new Date();

  tomorrow.setDate(today.getDate() + 1);
  afterTomorrow.setDate(today.getDate() + 2);

  day1Day.textContent = days[today.getDay()];
  day1Date.textContent = `${today.getDate()} ${months[today.getMonth()]}`;

  day2Date.textContent = days[tomorrow.getDay()];
  day3Date.textContent = days[afterTomorrow.getDay()];

  locationName.textContent = data.location.name;

  day1C.textContent = `${data.current.temp_c}°`
  day1WeatherIcon.src = data.current.condition.icon;
  day1Condition.textContent = data.current.condition.text;

  day2WeatherIcon.src = data.forecast.forecastday[1].day.condition.icon;
  day2C.textContent = data.forecast.forecastday[1].day.maxtemp_c;
  day2RnadNum.textContent = data.forecast.forecastday[1].day.mintemp_c;
  day2Condition.textContent = data.forecast.forecastday[1].day.condition.text;

  day3WeatherIcon.src = data.forecast.forecastday[2].day.condition.icon;
  day3C.textContent = data.forecast.forecastday[2].day.maxtemp_c;
  day3RnadNum.textContent = data.forecast.forecastday[2].day.mintemp_c;
  day3Condition.textContent = data.forecast.forecastday[2].day.condition.text;


}
getWeather();

formTag.addEventListener("submit", (event) => {
  event.preventDefault();
})

inputLocation.addEventListener("input" , (event) => {
  getWeather(event.target.value);
})

hamburgerMenu.addEventListener("click", () => {
  menuList.classList.toggle("show-menu");
})

