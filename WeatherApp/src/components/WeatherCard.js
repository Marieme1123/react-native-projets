import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

interface Props {
  cityName: string;
  currentWeather: any;
}

export default function WeatherCard({ cityName, currentWeather }: Props) {
  if (!currentWeather) return null;

  const { main, weather } = currentWeather;
  const iconCode = weather[0].icon;
  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;

  return (
    <View style={styles.card}>
      <Text style={styles.cityName}>{cityName}</Text>
      <Image source={{ uri: iconUrl }} style={styles.icon} />
      <Text style={styles.temp}>{Math.round(main.temp)}°C</Text>
      <Text style={styles.description}>{weather[0].description}</Text>

      <View style={styles.minMaxContainer}>
        <Text style={styles.minMaxText}>Min: {Math.round(main.temp_min)}°C</Text>
        <Text style={styles.minMaxText}>Max: {Math.round(main.temp_max)}°C</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#3b5998',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    marginVertical: 15,
    elevation: 4,
  },
  cityName: { fontSize: 28, fontWeight: 'bold', color: '#ffffff' },
  icon: { width: 100, height: 100 },
  temp: { fontSize: 48, fontWeight: 'bold', color: '#ffffff' },
  description: { fontSize: 18, color: '#e0e0e0', textTransform: 'capitalize', marginBottom: 10 },
  minMaxContainer: { flexDirection: 'row', justifyContent: 'space-between', width: '60%' },
  minMaxText: { fontSize: 14, color: '#ffffff' },
});