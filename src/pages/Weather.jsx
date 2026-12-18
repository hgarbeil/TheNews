import {useState, useEffect} from 'react' ;
import { getWeather, getWCodes, getLatLong } from '../services/weather_api';
import {getPhoto} from '../services/api' ;
import SplashImage from '../components/SplashImage' ;
import DailyWeatherCard from '../components/DailyWeatherCard' ;
import CurrentWeatherCard from '../components/CurrentWeatherCard' ; 
import '../css/weather.css'

function Weather () {
    var latitude = 23.0 ;
    var longitude = -157. ;

    const [weatherJSON, setWeather] = useState(null) ;
    const [loading, setLoading] = useState (true) ;
    const [wcodesJSON, setWCodes] = useState(null) ;
    const [randPhoto, setPhoto] = useState(null) ;
    const [myCoords, setCoords] = useState(null) ;

    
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
        function successLL (position) {
            setCoords([position.coords.latitude,position.coords.longitude]);
        }
        function errorLL (error) {
            console.log(position) ;
            setCoords([64.8,-147.8]);
        }
        const coords = async () => {
             try {
                const position = await getLatLong(successLL,errorLL) ;
                console.log(position) ;
             } catch  (error){
                console.log(error);
             }


        }
        coords() ;
    },[])
    

   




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
                
                const myWeather = await getWeather (myCoords[0], myCoords[1]) ;
                console.log(myWeather) ; 
                setWeather(myWeather) ;
                } catch (error) {

                } finally {
                    setLoading(false) ;
                }
            };
            loadWeather() ;
    },[myCoords]) ;
           
            
    return (
        <>
        {loading && <div className="loading">Loading...</div> } 
        {wcodesJSON && weatherJSON && (
            <div className="weather-card">
            <div className="top-row">
                <CurrentWeatherCard weather={weatherJSON} wcodes={wcodesJSON} />
                {randPhoto && <SplashImage randomPhoto={randPhoto}/>}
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