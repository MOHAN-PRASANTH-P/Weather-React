import { useEffect, useState } from 'react'
import './App.css'

import suniconjpg from "./assets/sun.jpg";
import cloudicon from "./assets/Cloud.jpg";
import drizzingicon from "./assets/Drizzling.jpg";
import searchicon from "./assets/search.jpeg";
import snowicon from "./assets/snow.jpg";
import windicon from "./assets/wind.jpg";
import HumidityIcon from "./assets/Humidity.jpg";
import Rainicon from "./assets/rain.jpeg";
import sunicon from "./assets/sun.jpeg";

const Weatherdetails = ({icon,temp,city,country,lat,log,region,humicon,windIcon,hum,wind}) => {
  return(
    <>
    <div className='SunImage'>
      <img src={icon} alt='sun'/>
    </div>
    <div className='Temperature'>
      <h2>{temp}°C</h2>
    </div>
    <div className='Location'>
      <h2>{city}</h2>
    </div>
    <div className='Country'>
      <h2>{country}</h2>
    </div>
    <div className='Cord'>
      <div>Latitude 
        <span className="lat">{lat}</span>
      </div>
      <div>Longitude 
        <span className="log">{log}</span>
      </div>
    </div>
    <div className='Region'>
      <h5>{region}</h5>
    </div>
    <div className='datacontainer'>
    <div className='HumIcon'>
      <img src={humicon}/>
      <div className='date'></div>
      <div className='hum-percentage'>{hum}%</div>
      <div>Humidity</div>
    </div>
    <div className='WindIcon'>
      <img src={windIcon}/>
      <div className='date'></div>
      <div className='wind-percentage'>{wind} km/h</div>
      <div>Wind-Rate</div>
    </div>
    </div>
    </>
  )
}

function App() {
  let api_key="ba0722ce2cac078bd2640e90f1292348";
  const [icon,setIcon]=useState(sunicon)
  const [text,setText]=useState("");
  const [temp,setTemp]=useState(0)
  const [city,setCity]=useState("City")
  const [country,setCountry]=useState("COUNTRY")
  const [lat,setLat]=useState(0)
  const [log,setLog]=useState(0)
  const [region,setRegion]=useState("Weather")
  const [hicon,setHicon]=useState(HumidityIcon)
  const [windcon,setWicon]=useState(windicon)
  const [hum,setHum]=useState(0)
  const [wind,setWind]=useState(0)
  const [citynf,setCitynf]=useState(false)
  const [loading,setLoading]=useState(false)

  const weatherIconMap = {
    "01d" : suniconjpg,
    "01n" : suniconjpg,
    "02d" : cloudicon,
    "02n" : cloudicon,
    "03d" : drizzingicon,
    "03n" : drizzingicon,
    "04d" : drizzingicon,
    "04n" : drizzingicon,
    "09d" : Rainicon,
    "09n" : Rainicon,
    "10d" : Rainicon,
    "10n" : Rainicon,
    "13d" : snowicon,
    "13n" : snowicon,
  }

  const search = async () => {
    setLoading(true)
    let url=`https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${api_key}&units=Metric`;

    try {
      let res=await fetch(url);
      let data=await res.json();
      if(data.cod === "404")
      {
        setCity("City not Found");
        setHum("--")
        setWind("--")
        setTemp("--")
        setCountry("--")
        setLat("--")
        setLog("--")
        setRegion("--")
        setCitynf(true);
        setLoading(false);
        return;
      }
      setHum(data.main.humidity)
      setWind(data.wind.speed)
      setTemp(Math.floor(data.main.temp))
      setCity(data.name)
      setCountry(data.sys.country)
      setLat(data.coord.lat)
      setLog(data.coord.lon)
      const weathericoncode = data.weather[0].icon;
      const region=data.weather[0].main;
      console.log(weathericoncode);
      setIcon(weatherIconMap[weathericoncode] || sunicon);
      setRegion(region);
      setCitynf(false)
    }
    catch(error) {
      console.log("An error occured: ",error.message);
    }finally {
      setLoading(false);
    }
  };

  const handlecity= (e) => {
    setText(e.target.value);
  }
const handleKeyDown = (e) => {
  if(e.key==="Enter") {
    search();
  }
useEffect(function() {
  search();
},[]);
}

  return (
    <>
    <div className="container">
      <div className='incontainer'>
        <input className='Input' type='text' placeholder='Search City' onChange={handlecity} value={text} onKeyDown={handleKeyDown}/> 
         <div className='searchImage'>
           <img src={searchicon} rel='search' onClick={() => search()}/>
         </div>
      </div>
      {loading && <div className='Loadingmsg'><h3>Loading...</h3></div>}
         <Weatherdetails icon={icon} temp={temp} city={city} country={country} lat={lat} log={log} region={region} 
         humicon={hicon} windIcon={windcon} hum={hum} wind={wind}/><a className='copyright'>Designed by: @Mohan Prasanth--</a>
      </div>
    </>
  )
}

export default App
