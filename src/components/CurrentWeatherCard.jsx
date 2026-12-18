import '../css/currentCard.css'

function CurrentWeatherCard ({wcodes, weather}){

    const mycurrent = weather.current ;
    const wcode = mycurrent.weather_code ;
    const imageSrc = wcodes[wcode].day.image ;
    const description = wcodes[wcode].day.description ;


    return (
        <div className="current-card">
            <div className='top-block'>
                <div className='temp'>{Math.round(mycurrent.temperature_2m)} °F</div>
                
                <div className="temp-right">
                    <div className='icon'><img src={imageSrc} alt="weather image" /></div>
                    <div>{description}</div>
                </div>
            </div>   
            <div className="bottom-block">
                <div className="bottom-child">
                    <br/>Wind Speed : {mycurrent.wind_speed_10m} mph
                    <br/>Wind Direction : {mycurrent.wind_direction_10m}° 
                    <br/>Precipitation : {mycurrent.precipitation} inches
                    <br/>Surface Pressure : {mycurrent.surface_pressure} hPa
                </div>
                <div className="bottom-child">
                        <br/>Sunrise : {weather.daily.sunrise[0]}
                        <br/>Sunset : {weather.daily.sunset[0]}
                        <br/>Moon Phase : {weather.daily.moon_phase[0]} 
                </div>
            </div>

        </div>
    )

}


export default CurrentWeatherCard 