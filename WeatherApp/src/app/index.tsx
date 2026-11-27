import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  SafeAreaView,
  Keyboard,
  Alert,
} from 'react-native';

import {
  getCurrentLocationWeather,
  getWeatherByCity,
} from '../services/weatherService';
import {
  getSavedCities,
  saveCity,
  removeCity,
} from '../services/storageService';

import WeatherCard from '../components/WeatherCard';
import ForecastList from '../components/ForecastList';

export default function HomeScreen() {
  const [cityInput, setCityInput] = useState('');
  const [currentCityName, setCurrentCityName] = useState('');
  const [weatherData, setWeatherData] = useState<any>(null);
  const [savedCities, setSavedCities] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initApp();
  }, []);

  const initApp = async () => {
    try {
      setLoading(true);
      const cities = await getSavedCities();
      setSavedCities(cities);

      const locationData = await getCurrentLocationWeather();
      setCurrentCityName(locationData.cityName);
      setWeatherData(locationData.weatherData);
    } catch (error: any) {
      Alert.alert('Erreur', error.message || 'Impossible de récupérer la météo locale.');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectCity = async (cityName: string) => {
    try {
      setLoading(true);
      const data = await getWeatherByCity(cityName);
      setWeatherData(data);
      setCurrentCityName(cityName);
    } catch (error) {
      Alert.alert('Erreur', `Impossible de récupérer les données pour ${cityName}.`);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCity = async () => {
    if (!cityInput.trim()) return;

    try {
      setLoading(true);
      await getWeatherByCity(cityInput);
      const updatedList = await saveCity(cityInput.trim());
      if (updatedList) setSavedCities(updatedList);
      await handleSelectCity(cityInput.trim());
      setCityInput('');
      Keyboard.dismiss();
    } catch (error) {
      Alert.alert('Introuvable', 'Cette ville n existe pas ou est inaccessible.');
      setLoading(false);
    }
  };

  const handleDeleteCity = async (cityNameToDelete: string) => {
    const updatedList = await removeCity(cityNameToDelete);
    if (updatedList) setSavedCities(updatedList);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>Application Météo</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Ajouter une ville (ex: Nice)"
          value={cityInput}
          onChangeText={setCityInput}
        />
        <TouchableOpacity style={styles.addButton} onPress={handleAddCity}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.citiesListContainer}>
        <TouchableOpacity style={styles.cityChipGPS} onPress={initApp}>
          <Text style={styles.cityChipText}>📍 Ma position</Text>
        </TouchableOpacity>

        <FlatList
          data={savedCities}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <View style={styles.cityChip}>
              <TouchableOpacity onPress={() => handleSelectCity(item)}>
                <Text style={styles.cityChipText}>{item}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleDeleteCity(item)}
                style={styles.deleteButton}
              >
                <Text style={styles.deleteText}> ✕</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      </View>

      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#3b5998" />
          <Text style={{ marginTop: 10 }}>Chargement de la météo...</Text>
        </View>
      ) : (
        weatherData && (
          <FlatList
            ListHeaderComponent={
              <>
                <WeatherCard
                  cityName={currentCityName}
                  currentWeather={weatherData.list[0]}
                />
                <ForecastList list={weatherData.list} />
              </>
            }
            data={[]}
            renderItem={null}
            showsVerticalScrollIndicator={false}
          />
        )
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f7fa', paddingHorizontal: 16, paddingTop: 40 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 15, color: '#1a1a1a' },
  inputContainer: { flexDirection: 'row', marginBottom: 10 },
  input: { flex: 1, backgroundColor: '#ffffff', borderRadius: 10, paddingHorizontal: 15, height: 45, borderWidth: 1, borderColor: '#e0e0e0' },
  addButton: { backgroundColor: '#3b5998', width: 45, height: 45, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginLeft: 8 },
  addButtonText: { color: '#ffffff', fontSize: 24, fontWeight: 'bold' },
  citiesListContainer: { flexDirection: 'row', marginVertical: 10 },
  cityChipGPS: { backgroundColor: '#4caf50', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 8, marginRight: 8 },
  cityChip: { backgroundColor: '#ffffff', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 8, marginRight: 8, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#dddddd' },
  cityChipText: { color: '#333333', fontWeight: '600' },
  deleteButton: { marginLeft: 6 },
  deleteText: { color: '#ff5252', fontWeight: 'bold' },
  loaderContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});