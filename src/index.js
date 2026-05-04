function changeTemperature(response) {
  let currentCity = document.querySelector("#current-city");
  let currentTemperature = document.querySelector("#current-temperature");
  currentCity.innerHTML = response.data.city;
  currentTemperature.innerHTML = Math.round(response.data.temperature.current);
}

function replaceCity(event) {
  event.preventDefault();
  let newcity = document.querySelector("#search-input");
  let city = newcity.value;

  let apiUrl = `https://api.shecodes.io/weather/v1/current?query=${city}&key=0d9d6fa642662e53t328bfec1ado0b77&units=metric`;
  axios.get(apiUrl).then(changeTemperature);
}

let form = document.querySelector("#search-form");
form.addEventListener("submit", replaceCity);

function formatDate(date) {
  let minutes = date.getMinutes();
  let hours = date.getHours();
  let day = date.getDay();

  if (minutes < 10) {
    minutes = `0${minutes}`;
  }

  if (hours < 10) {
    hours = `0${hours}`;
  }

  let days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  let formattedDay = days[day];
  return `${formattedDay} ${hours}:${minutes}`;
}

let currentDateELement = document.querySelector("#current-date");
let currentDate = new Date();

currentDateELement.innerHTML = formatDate(currentDate);
