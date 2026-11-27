import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const VideoCard = ({ item, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image
        style={styles.thumbnail}
        source={{ uri: `https://img.youtube.com/vi/${item.id}/hqdefault.jpg` }}
      />
      <View style={styles.row}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{item.channel[0]}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
          <Text style={styles.meta}>{item.channel} · {item.views}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default VideoCard;

const styles = StyleSheet.create({
  card: {
    marginBottom: 20,
  },
  thumbnail: {
    width: '100%',
    height: 220,
  },
  row: {
    flexDirection: 'row',
    padding: 10,
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#cc0000',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  avatarText: {
    color: 'white',
    fontSize: 18,
  },
  title: {
    fontSize: 16,
    fontWeight: '500',
  },
  meta: {
    color: 'gray',
    marginTop: 2,
  },
});