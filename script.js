const btn= document.getElementById('search-btn');
const input = document.getElementById('city-input');
const cityName= document.getElementById('city-name');
const cityTime= document.getElementById('city-time');
const cityTemp= document.getElementById('city-temp');

async function getdata(latitude,longitude){
    const promise= await fetch(`https://api.weatherapi.com/v1/current.json?key=5eeb2e322a8f4a6693335140262201&q=${latitude},${longitude}&aqi=yes`);
    return await promise.json();
}
async function getdatabyname(city){
    try{
        const promise= await fetch(`https://api.weatherapi.com/v1/current.json?key=5eeb2e322a8f4a6693335140262201&q=${city}&aqi=yes`);
        return await promise.json()
    }
    catch(e){
        console.log('API error:', e);
    }
}
function updateUI(result){
    cityName.textContent = `${result.location.name}, ${result.location.region} - ${result.location.country}`;
    cityTime.textContent = `${result.location.localtime}`;
    cityTemp.textContent= `${result.current.temp_c}`;
}

async function gotlocation(pos){
   const result= await getdata(pos.coords.latitude, pos.coords.longitude);
   updateUI(result);
}

function notLocation(){
    console.log('Some Issue');
}

async function getLocation(){
    navigator.geolocation.getCurrentPosition(gotlocation,notLocation);
}

window.addEventListener('load', getLocation);

btn.addEventListener('click', async () => {
    const value= input.value;
    const result = await getdatabyname(value);
    updateUI(result);
})

//http://api.weatherapi.com/v1/current.json?key=5eeb2e322a8f4a6693335140262201&q=new%20delhi&aqi=yes