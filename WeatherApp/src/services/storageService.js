import AsyncStorage from '@react-native-async-storage/async-storage';

const CITIES_KEY = '@weather_cities';

export const getSavedCities = async (): Promise<string[]> => {
  try {
    const jsonValue = await AsyncStorage.getItem(CITIES_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error('Erreur de lecture :', e);
    return [];
  }
};

export const saveCity = async (cityName: string) => {
  try {
    const currentCities = await getSavedCities();
    const exists = currentCities.some(
      (c) => c.toLowerCase() === cityName.toLowerCase()
    );
    if (!exists) {
      const updatedCities = [...currentCities, cityName];
      await AsyncStorage.setItem(CITIES_KEY, JSON.stringify(updatedCities));
      return updatedCities;
    }
    return currentCities;
  } catch (e) {
    console.error('Erreur lors de la sauvegarde :', e);
  }
};

export const removeCity = async (cityName: string) => {
  try {
    const currentCities = await getSavedCities();
    const updatedCities = currentCities.filter((city) => city !== cityName);
    await AsyncStorage.setItem(CITIES_KEY, JSON.stringify(updatedCities));
    return updatedCities;
  } catch (e) {
    console.error('Erreur lors de la suppression :', e);
  }
};