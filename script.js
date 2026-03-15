async function getWeather(){

let city = document.getElementById("city").value;

let apiKey = "36532e024312971afd2269567c9ae2d1";

let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

let response = await fetch(url);

let data = await response.json();
let icon = data.weather[0].icon;

document.getElementById("icon").src =
"https://openweathermap.org/img/wn/" + icon + "@2x.png";
document.getElementById("cityName").innerText = data.name;

document.getElementById("temperature").innerText =
"Temperature: " + data.main.temp + " °C";

document.getElementById("description").innerText =
"Weather: " + data.weather[0].description;

}