import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';
import { useState } from 'react';
import { red } from '@mui/material/colors';


export default function SearchBox({updateWeatherInfo}) {
    const [city, setCity] = useState("");
    const [error, setError] = useState(false);

    const API_URL="https://api.openweathermap.org/data/2.5/weather";
    const API_KRY="67296d376d2e225246b6f30fe1b0877f";

    const getWeatherInfo=async()=>{
        try{
            const response = await fetch(`${API_URL}?q=${city}&appid=${API_KRY}&units=metric`);
            const jsonResponse=await response.json();
           // console.log(jsonResponse);
            const result = {
                city:city,
                temp: jsonResponse.main.temp,
                tempMin: jsonResponse.main.temp_min,
                tempMax: jsonResponse.main.temp_max,
                humidity: jsonResponse.main.humidity,
                feelsLike: jsonResponse.main.feels_like,
                weather: jsonResponse.weather[0].description,
            }
            console.log(result);
        return result;
        }catch(err){
            throw err;
        }
       
    }
    const handleChange = (evt) => {
        setCity(evt.target.value);
    }
    const handleSubmit = async (evt) => {
        try{
            evt.preventDefault();
            console.log(city);
        const newInfo = await getWeatherInfo();
        updateWeatherInfo(newInfo);
            setCity('')
        } catch(err){
            setError(true)
        }
       
    }

    return (
        <div className='Search-Box'>
          {/* <h3>Search for the weather</h3> */}

            <form onSubmit={handleSubmit}>
                <TextField id="City" label="City Name" variant="outlined"
                    required value={city} onChange={handleChange} />
                <br></br>
                <br></br>
                <Button variant="contained" type='submit'>Search</Button>
                {error && <p style={{color:""}}>  No such place exists!</p>}
            </form>
        </div>
    )
}