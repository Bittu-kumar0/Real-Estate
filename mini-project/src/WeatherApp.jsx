import { useState } from 'react';
import SearchBox from './SearchBox';
import InfoBox from './InfoBox';

 export default function WeatherApp() {

const[weatherInfo, setWeatherInfo]=useState({
    city: "pune",
    feelsLike: 23.64,
    temp: 25.05,
    tempMin: 25.05,
    tempMax: 25.05,
    humidity: 47,
    weather: "haze",
});



const updateWeatherInfo = (newInfo) => {
    setWeatherInfo(newInfo);

}
    return(
        <div style={{textAlign:"center"}}>
            <h2> Weather App by Delta</h2>
            <SearchBox key="searchBox" updateWeatherInfo={updateWeatherInfo}/>
            <InfoBox key="infoBox" info={weatherInfo}/>
        </div>
    )
}

