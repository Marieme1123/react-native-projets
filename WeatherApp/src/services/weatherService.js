import axios from 'axios';
import * as Location from 'expo-location';

// 1. Déclaration des constantes EN HAUT du fichier
const API_KEY = process.env.EXPO_PUBLIC_WEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// 2. Météo par nom de ville
export const getWeatherByCity = async (cityName) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/forecast?q=${cityName}&units=metric&lang=fr&appid=${API_KEY}`
    );
    return response.data;
  } catch (error) {
    console.error(`Erreur pour la ville ${cityName} :`, error);
    throw error;
  }
};

// 3. Météo par coordonnées GPS
export const getWeatherByCoords = async (latitude, longitude) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/forecast?lat=${latitude}&lon=${longitude}&units=metric&lang=fr&appid=${API_KEY}`
    );
    return response.data;
  } catch (error) {
    console.error('Erreur par coordonnées :', error);
    throw error;
  }
};

// 4. Géolocalisation de l'utilisateur
export const getCurrentLocationWeather = async () => {
  let { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== 'granted') {
    throw new Error('Permission de géolocalisation refusée.');
  }

  let location = await Location.getCurrentPositionAsync({});
  const { latitude, longitude } = location.coords;

  let geocode = await Location.reverseGeocodeAsync({ latitude, longitude });
  const cityName = geocode[0]?.city || geocode[0]?.subregion || 'Ma Position';

  const weatherData = await getWeatherByCoords(latitude, longitude);
  return { cityName, weatherData };
};