import React, { useState } from 'react';
import { FlatList, StyleSheet, TextInput, View } from 'react-native';
import VideoCard from '../components/VideoCard';
import videos from '../data/videos';

const Explore = ({ navigation }) => {
  const [search, setSearch] = useState('');

  const filtered = videos.filter((v) =>
    v.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={{ flex: 1, backgroundColor: 'white' }}>
      <TextInput
        style={styles.input}
        placeholder="Rechercher"
        value={search}
        onChangeText={(text) => setSearch(text)}
      />
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <VideoCard item={item} onPress={() => navigation.navigate('Video', { item })} />
        )}
      />
    </View>
  );
};

export default Explore;

const styles = StyleSheet.create({
  input: {
    margin: 10,
    marginTop: 40,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 20,
  },
});