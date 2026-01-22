const btn= document.getElementById('search-btn');
const input = document.getElementById('city-input');
const cityName= document.getElementById('city-name');
const cityTime= document.getElementById('city-time');
const cityTemp= document.getElementById('city-temp');

async function getdata(city){
    const promise= await fetch(`https://api.weatherapi.com/v1/current.json?key=5eeb2e322a8f4a6693335140262201&q=${city}&aqi=yes`);
    return await promise.json()
}

btn.addEventListener('click', async () => {
    const value= input.value;
    const result = await getdata(value);
    cityName.textContent = `${result.location.name}, ${result.location.region} - ${result.location.country}`;
    cityTime.textContent = `${result.location.localtime}`;
    cityTemp.textContent= `${result.current.temp_c}`;
})

//http://api.weatherapi.com/v1/current.json?key=5eeb2e322a8f4a6693335140262201&q=new%20delhi&aqi=yes