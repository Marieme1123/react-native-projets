import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { WebView } from 'react-native-webview';

const VideoPlayer = ({ route }) => {
  const { item } = route.params;
  const url = `https://www.youtube.com/embed/${item.id}`;

  return (
    <View style={{ flex: 1, backgroundColor: 'white' }}>
      <View style={styles.player}>
        {Platform.OS === 'web' ? (
          React.createElement('iframe', {
            src: url,
            style: { width: '100%', height: '100%', border: 0 },
            allowFullScreen: true,
          })
        ) : (
          <WebView source={{ uri: url }} allowsFullscreenVideo />
        )}
      </View>
      <View style={{ padding: 12 }}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.meta}>{item.channel} · {item.views}</Text>
      </View>
    </View>
  );
};

export default VideoPlayer;

const styles = StyleSheet.create({
  player: {
    width: '100%',
    height: 220,
  },
  title: {
    fontSize: 18,
    fontWeight: '500',
  },
  meta: {
    color: 'gray',
    marginTop: 4,
  },
});