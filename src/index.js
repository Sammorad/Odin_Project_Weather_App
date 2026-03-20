import "./style.css"
import cloudImage from "./images/weather-cloudy.svg"

//const img = document.querySelector("img")


const CONFIG = {
  UNITS : {
    CELSIUS: {label:"Celsius", queryParam: "units=metric", symbol: "C"  },
    FAHRENHEIT: {label: "Faherenheit", queryParam: "", symbol: "F"}
  },
  API_BASE: "https://api.openweathermap.org/data/2.5/weather",
  API_KEY: "685ec77048c2d6b6456089798d0d62d3"
}
const units = document.createElement("select")
units.name = "UNITS"
Object.values(CONFIG.UNITS).forEach(unit => {
  const option = document.createElement("option")
  option.value = Object.keys(CONFIG.UNITS).find(key => CONFIG.UNITS[key].label === unit.label) 
  option.innerText = unit.label
  units.appendChild(option)
})
const headings = document.querySelector('.headings') //created a div to contain the headings 
const weatherNow = document.createElement("h1")

const cloud = document.createElement("img")
const subheading = document.createElement("div")//a container div for the weater loggo and cloud image 
subheading.classList.add("subheading")
weatherNow.innerText = "Weather Now"
weatherNow.classList.add("heading")
cloud.src = cloudImage

const fahrenheit = document.createElement("option")
fahrenheit.value= "Fahrenheit"
fahrenheit.innerText = "Fahrenheit";
const celsius = document.createElement("option");
celsius.value = "Celsius"
celsius.innerText = "Celsius"
units.appendChild(celsius)
units.appendChild(fahrenheit)
subheading.appendChild(cloud)
subheading.appendChild(weatherNow)
headings.appendChild(subheading)
headings.appendChild(units)
headings.classList.add("headings")
const search = document.querySelector(".searchButton")
const locationValue = document.querySelector(".inputText")//let us collect the desired location here 
function createWeatherDetail(label, value){
  const container = document.createElement("div")
  container.classList.add("inners")
  const labelEl = document.createElement("H3")
  labelEl.innerText = label
  const valueE1 = document.createElement("h3")
  valueE1.innerText = value
  container.append(labelEl, valueE1)
  return container
}
search.addEventListener("click", async (event)=>{
    event.preventDefault()
    let selectedUnit 
    try{
      const location = locationValue.value
      let unit
    const unitConfig = CONFIG.UNITS[units.value]
    const selectedUnit = unitConfig.symbol
    // if user selected "Celsius", this gets: { label: "Celsius", queryParam: "units=metric", symbol: "C" }
    //if user selected "Celsius", this gets { label: "Fahrenheit", queryParam:"", symbol: "F"}
    let response = await fetch(
      `${CONFIG.API_BASE}?q=${location}&appid=${CONFIG.API_KEY}&${unitConfig.queryParam}`)
    const data = await response.json()
    console.log(data.main)
    const locationForm = document.querySelector(".location")  
    const resultDiv = document.createElement("section")//section containing the location and its weather details 
    resultDiv.classList.add("showDailyTemp")
    const neededLocation = document.createElement("h1")//name of the requested location 
    neededLocation.innerText = location
    neededLocation.classList.add("locationName")
    const aveTemperature = document.createElement("div")//display the average daily temperature
    aveTemperature.classList.add("aveTemperature")
    const aveTemHeading = document.createElement("H1")
    aveTemHeading.innerText = `${data.main.temp}${selectedUnit}`
    aveTemHeading.classList.add("tempDisplay")
    aveTemperature.appendChild(aveTemHeading)
    const otherItems = document.createElement("div")//container for all other elements 
    otherItems.classList.add("otheritems")
    const feelsLike = createWeatherDetail("Feels Like", data.main.feels_like)
    const humidity = createWeatherDetail("Humidity", data.main.humidity)
    const windSpeed =createWeatherDetail("Wind Speed", data.wind.speed)
    const pressure = createWeatherDetail("Pressure", data.main.pressure)
    otherItems.appendChild(feelsLike)
    otherItems.appendChild(humidity)
    otherItems.appendChild(windSpeed)
    otherItems.appendChild(pressure)
    


    
    resultDiv.appendChild(neededLocation)
    resultDiv.appendChild(aveTemperature)
    resultDiv.appendChild(otherItems)
    
    locationForm.appendChild(resultDiv)
    
    

    
  }
  catch (error){
  console.error("error fetching weather:", error)

}






})



