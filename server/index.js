const express = require('express');
const axios   = require('axios');
const cors    = require('cors');

const app = express();
app.use(cors());

async function cityToCoords(city) {
    const res = await axios.get('https://geocoding-api.open-meteo.com/v1/search', {
        params: { name: city, count: 1, language: 'en', format: 'json'}
    });

    if(!res.data.results || res.data.results.length === 0) return null;
    const place = res.data.results[0];
    return {
        lat: place.latitude,
        lon: place.longitude,
        name: place.name,
        country: place.country_code
    };
}

async function fetchWeather(lat, lon) {
    const res = await axios.get('https://api.open-meteo.com/v1/forecast', {
        params: {
            latitude: lat,
            longitude: lon,
            current: 'temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code',
            daily: 'temperature_2m_max,temperature_2m_min,weather_code',
            timezone: 'auto' ,
            forecast_days: 6
        }
    });
    return res.data;
}

async function coordsToCity(lat, lon) {
  const res = await axios.get('https://api.bigdatacloud.net/data/reverse-geocode-client', {
    params: { latitude: lat, longitude: lon, localityLanguage: 'en' }
  });
  return {
    name:    res.data.city || res.data.locality || res.data.principalSubdivision || 'Your Location',
    country: res.data.countryCode || ''
  };
}

app.get('/weather', async (req, res) => {
    try{
        const { city, lat, lon } = req.query;
        let coords;
        let locationName;

        if(city) {
            coords = await cityToCoords(city);
            if(!coords) return res.status(404).json({ error: 'City not found. Please try another name.'});
            locationName = { name: coords.name, country: coords.country };
        } else {
            coords = { lat, lon };
            locationName = await coordsToCity(lat, lon);
        }

        const weather = await fetchWeather(coords.lat, coords.lon);

        res.json({
            name: locationName.name,
            country: locationName.country,
            weather: weather
        });
    } catch (err) {
        console.log('Error:', err.message);
        res.status(500).json({ error: 'Something went wrong. Please try again.'})
    }
});

app.listen(5000, () => console.log('Server running on http://localhost:5000'));