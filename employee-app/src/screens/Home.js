// import React from 'react';
import { FlatList, Image, StyleSheet, Text, View } from 'react-native';
import { Card, FAB } from 'react-native-paper';

const data = [
  { id: '1', name: 'Marieme', email: 'mariemembayen@gmail.com', salary: '5 LPA', phone: '0745031600', position: 'Web developer', picture: 'https://picsum.photos/id/1011/400' },
  { id: '2', name: 'John Doe', email: 'dohjoe@gmail.com', salary: '6 LPA', phone: '06153142600', position: 'Designer', picture: 'https://picsum.photos/id/1012/400' },
  { id: '3', name: 'Jane Smith', email: 'janesmith@gmail.com', salary: '7 LPA', phone: '0785963512', position: 'Manager', picture: 'https://picsum.photos/id/1027/400' },
];

const Home = (props) => {
  const renderList = ({ item }) => {
    return (
      <Card
        style={styles.mycard}
        onPress={() => props.navigation.navigate('Profile', { item })}
      >
        <View style={styles.cardView}>
          <Image style={styles.image} source={{ uri: item.picture }} />
          <View style={{ marginLeft: 20 }}>
            <Text style={styles.text}>{item.name}</Text>
            <Text>{item.position}</Text>
          </View>
        </View>
      </Card>
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={data}
        renderItem={({ item }) => renderList({ item })}
        keyExtractor={(item) => `${item.id}`}
      />
      <FAB
        style={styles.fab}
        small={false}
        icon="plus"
        theme={{ colors: { accent: '#006aff' } }}
        onPress={() => props.navigation.navigate('Create')}
      />
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  mycard: {
    margin: 8,
    padding: 10,
  },
  cardView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  text: {
    fontSize: 24,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  },
});