

const base_url = "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,moon_phase,wind_speed_10m_max,wind_direction_10m_dominant,precipitation_sum&current=is_day,temperature_2m,precipitation,weather_code,wind_speed_10m,wind_direction_10m,surface_pressure&wind_speed_unit=mph&temperature_unit=fahrenheit&precipitation_unit=inch" ;

export const getWCodes = async () => {

    try {
        const wcodes = await fetch('descriptions.json') ;
        const wcodesJSON = await wcodes.json() ;
        return wcodesJSON ;


    } catch (error) {
        console.log(error) ;
    }
}



export const getLatLong = async (successFcn, errorFcn)=> {
    
    

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(successFcn) ;
    }

}

export const getWeather = async (latitude, longitude) => {
    
    let weatherURL =`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,moon_phase,wind_speed_10m_max,wind_direction_10m_dominant,precipitation_sum&current=temperature_2m,precipitation,weather_code,wind_speed_10m,wind_direction_10m,surface_pressure&wind_speed_unit=mph&temperature_unit=fahrenheit&precipitation_unit=inch` ;

    
    try {
        const response = await fetch(weatherURL);
        const weatherJSON = await response.json();
        return weatherJSON ;
    }
    catch (error) {
        console.log(error) ;
    }
}