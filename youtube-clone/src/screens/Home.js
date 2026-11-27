import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import VideoCard from '../components/VideoCard';
import videos from '../data/videos';

const Home = ({ navigation }) => {
  return (
    <View style={{ flex: 1, backgroundColor: 'white' }}>
      <View style={styles.header}>
        <View style={styles.logo}>
          <MaterialIcons name="smart-display" size={32} color="#cc0000" />
          <Text style={styles.logoText}>YouTube</Text>
        </View>
        <View style={styles.icons}>
          <MaterialIcons name="notifications-none" size={28} color="black" />
          <MaterialIcons name="search" size={28} color="black" style={{ marginLeft: 15 }} />
        </View>
      </View>

      <FlatList
        data={videos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <VideoCard item={item} onPress={() => navigation.navigate('Video', { item })} />
        )}
      />
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  header: {
    height: 60,
    paddingTop: 10,
    paddingHorizontal: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    elevation: 4,
  },
  logo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 22,
    fontWeight: 'bold',
    marginLeft: 5,
  },
  icons: {
    flexDirection: 'row',
  },
});