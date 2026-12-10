const formInput = document.querySelector(".form-input");
const city = document.querySelector("#city");
const displayInfo = document.querySelector(".display-info");
const message = document.querySelector(".message");

let defaultCity = "Lomé";
let API_KEY = "fe8e44f04ae8a3031c8299c80d1c6265";

formInput.addEventListener("submit", (event) => {
  event.preventDefault();
  if (city.value != "") {
    defaultCity = city.value.trim();
    displayWeater();
  }
});

async function getWeather() {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${defaultCity}&appid=${API_KEY}`,
    );

    if (response.status === 404) {
      message.textContent = "City not found";
      return;
    }
    if (!response.ok) {
      throw new Error("Erreur survenu");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
  }
}

async function displayWeater() {
  displayInfo.innerHTML = "";
  const data = await getWeather();
  if (data === undefined) {
    return;
  }
  //City
  const spanCity = document.createElement("span");
  const pCity = document.createElement("p");
  const divCity = document.createElement("div");
  divCity.classList.add("city-name");
  pCity.textContent = "City Name";
  spanCity.textContent = data.name;
  divCity.append(pCity, spanCity);

  //Current temperature
  const spanTemp = document.createElement("span");
  const pTemp = document.createElement("p");
  const divTemp = document.createElement("div");
  divTemp.classList.add("current-temperature");
  pTemp.textContent = "Curent Temperature";
  spanTemp.textContent = `${(data.main.temp - 273.15).toFixed(1)} °C`;
  divTemp.append(pTemp, spanTemp);

  //Weather description
  const spanDescription = document.createElement("span");
  const pDescription = document.createElement("p");
  const divDescription = document.createElement("div");
  divDescription.classList.add("description-weather");
  pDescription.textContent = "Weather Description";
  spanDescription.textContent = data.weather[0].description;
  divDescription.append(pDescription, spanDescription);

  //Humidity
  const spanHumidity = document.createElement("span");
  const pHumidity = document.createElement("p");
  const divHumidity = document.createElement("div");
  divHumidity.classList.add("humidity");
  pHumidity.textContent = "Humidity";
  spanHumidity.textContent = `${data.main.humidity} %`;
  divHumidity.append(pHumidity, spanHumidity);

  //Wind speed
  const spanWind = document.createElement("span");
  const pWind = document.createElement("p");
  const divWind = document.createElement("div");
  divWind.classList.add("wind-speed");
  pWind.textContent = "Wind Speed";
  spanWind.textContent = `${(data.wind.speed * 3.6).toFixed(1)} Km/h`;
  divWind.append(pWind, spanWind);

  // temperature perceived
  const spanTempPerceived = document.createElement("span");
  const pTempPerceived = document.createElement("p");
  const divTempPerceived = document.createElement("div");
  divTempPerceived.classList.add("temperature-perceived");
  pTempPerceived.textContent = "Temperature Perceived";
  spanTempPerceived.textContent = `${(data.main.feels_like - 273.15).toFixed(1)} °C`;
  divTempPerceived.append(pTempPerceived, spanTempPerceived);

  //Icon
  const imageIcon = document.createElement("img");
  const divIcon = document.createElement("div");
  divIcon.classList.add("icon");
  imageIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  divIcon.append(imageIcon);

  //Add in div
  displayInfo.append(
    divCity,
    divTemp,
    divDescription,
    divHumidity,
    divWind,
    divTempPerceived,
    divIcon,
  );
}

displayWeater();
