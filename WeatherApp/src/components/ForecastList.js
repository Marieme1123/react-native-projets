import React from 'react';
import { View, Text, FlatList, Image, StyleSheet } from 'react-native';

interface Props {
  list: any[];
}

export default function ForecastList({ list }: Props) {
  const dailyForecasts = list.filter((_, index) => index % 8 === 0);

  const renderItem = ({ item }: { item: any }) => {
    const date = new Date(item.dt * 1000).toLocaleDateString('fr-FR', {
      weekday: 'short',
      day: 'numeric',
    });

    const iconUrl = `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`;

    return (
      <View style={styles.item}>
        <Text style={styles.dateText}>{date}</Text>
        <Image source={{ uri: iconUrl }} style={styles.icon} />
        <Text style={styles.tempText}>{Math.round(item.main.temp)}°C</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Prévisions à 5 jours</Text>
      <FlatList
        data={dailyForecasts}
        renderItem={renderItem}
        keyExtractor={(item) => item.dt.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 10 },
  title: { fontSize: 18, fontWeight: 'bold', color: '#333333', marginBottom: 10 },
  item: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 12,
    alignItems: 'center',
    marginRight: 10,
    width: 90,
    elevation: 2,
  },
  dateText: { fontSize: 14, fontWeight: '600', color: '#555555', textTransform: 'capitalize' },
  icon: { width: 50, height: 50 },
  tempText: { fontSize: 16, fontWeight: 'bold', color: '#333333' },
});