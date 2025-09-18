function getWeather(){
    let city=document.getElementById("city");
    showWeather(city.value)
}
async function showWeather(city) {
    const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': '344b9987efmshbcbc4e275452a2ep177356jsn5ade6bc48d5c',
            'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
        }
    };
    try {
        const response = await fetch(url, options);
        if(!response){
            throw new Error("wether not supported")
        }
        const result = await response.json();
        getData(result)
    } catch (error) {
        console.error(error);
    }
}
function getData(result) {
    let item = document.getElementById("main");
    item.innerHTML = `
        <p>City: ${result.name}</p>
        <p>Temperature: ${result.main.temp}</p>
    `;
}

