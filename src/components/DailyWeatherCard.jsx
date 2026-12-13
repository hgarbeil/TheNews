import '../css/dailyCard.css'

function DailyWeatherCard ({wcodes, weather, day}){

    const mydaily = weather.daily ;
    const wcode = mydaily.weather_code[day] ;
    var time = mydaily.time[day];
    if (day ==0){
        time = 'Today' ;

    }
    if (day==1){
        time = 'Tomorrow' ;
    }

    return (
        <div className="daily-card">
            <div className="temp-block">
                <div>{time}</div>
                <div className="daily-image"><img src={wcodes[wcode].day.image} alt="weather image" /></div>
                
                <div>{wcodes[wcode].day.description}</div>
                <div>Max : {mydaily.temperature_2m_max[day]} F</div>
                <div>Min : {mydaily.temperature_2m_min[day]} F</div>
                <div>WindSpeed : {mydaily.wind_speed_10m_max[day]} mph</div>
                <div>WindDir : {mydaily. wind_direction_10m_dominant[day]}</div>
                <div>Precip : {mydaily.precipitation_sum[day]} "</div>
                
                
            </div>
        </div>

    )

}

export default DailyWeatherCard 