const cityName = document.getElementById("cityName");
const myButton = document.getElementById("myButton");
const loading = document.getElementById("loading");
const weatherCard = document.getElementById("weatherCard");

myButton.addEventListener("click", getWeather);

function getWeather() {
    const city = cityName.value.trim();
    if (!city) {
        alert("Yo, type a city first 😎");
        return;
    }

    loading.style.display = "flex"; 
    weatherCard.style.display = "none";

fetch(`https://api.weatherapi.com/v1/current.json?key=def96901bd8446ad806224844252111&q=${city}`)

        .then(res => res.json())
        .then(data => {
            loading.style.display = "none";
            weatherCard.style.display = "block";

            document.getElementById("city").textContent = data.location.name;
            document.getElementById("temperature").textContent = `Temp: ${data.current.temp_c}°C`;
            document.getElementById("feelsLike").textContent = `Feels like: ${data.current.feelslike_c}°C`;
            document.getElementById("condition").textContent = `Condition: ${data.current.condition.text}`;
            document.getElementById("wind").textContent = `Wind: ${data.current.wind_kph} km/h ${data.current.wind_dir}`;
            document.getElementById("icon").src = "https:" + data.current.condition.icon;

        })
        .catch(err => {
            loading.style.display = "none";
            console.error("Bruh something blew up:", err);
            alert("Failed to fetch that data, mate 😭");
        });
}
