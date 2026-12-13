import {useState, useEffect} from 'react' ;
import { getWeather, getWCodes } from '../services/weather_api';
import {getPhoto} from '../services/api' ;
import DailyWeatherCard from '../components/DailyWeatherCard' ;
import CurrentWeatherCard from '../components/CurrentWeatherCard' ; 
import '../css/weather.css'

function Weather () {
    const latitude = 23.0 ;
    const longitude = -157. ;

    const [weatherJSON, setWeather] = useState(null) ;
    const [loading, setLoading] = useState (true) ;
    const [wcodesJSON, setWCodes] = useState(null) ;
    const [randPhoto, setPhoto] = useState(null) ;

    useEffect(()=>{
        const loadPhoto = async()=> {
            try {
                const photos = await getPhoto() ;
                console.log(photos) ;
                setPhoto(photos.urls.regular) ;
            } catch (error) {
                console.log(error) ;
            }
        }
        loadPhoto () ;
    },[]) ;

    useEffect(()=>{

        const loadWCodes = async () => {
            try {
                const wcodes = await getWCodes() ;
                console.log(wcodes) ;
                setWCodes (wcodes) ;
            } catch (error) {
                console.log(error) ;
            }

        }

        loadWCodes() ;

    },[])

    useEffect (()=>{
            
            const loadWeather = async ()=>{
                try {
                const myWeather = await getWeather (latitude, longitude) ;
                console.log(myWeather) ; 
                setWeather(myWeather) ;
                } catch (error) {

                } finally {
                    setLoading(false) ;
                }
            };
            loadWeather() ;
    },[]) ;
           
            
    return (
        <>
        {loading && <div className="loading">Loading...</div> } 
        {wcodesJSON && weatherJSON && (
            <div className="weather-card">
            <div className="top-row">
                <CurrentWeatherCard weather={weatherJSON} wcodes={wcodesJSON} />
                {randPhoto && <div className='image'><img src={randPhoto} alt="photo"/></div>}
            </div>
            <div className="daily-row">
            {weatherJSON.daily.time.map ((mytime, index) => (
            <DailyWeatherCard wcodes={wcodesJSON} weather={weatherJSON} day={index} key={index}/>))}
            </div>
            
            </div>
            )
            }
            
        
        </>
    )
}

export default Weather 