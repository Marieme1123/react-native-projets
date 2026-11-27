// import React from 'react';
// import { Image, Linking, Platform, StyleSheet, Text, View } from 'react-native';
// import { LinearGradient } from 'expo-linear-gradient';
// import { Button, Card } from 'react-native-paper';
// import { Entypo, MaterialIcons } from '@expo/vector-icons';

// const Profile = ({ route }) => {
//   const { item } = route.params;

//   const openDial = () => {
//     if (Platform.OS === 'ios') {
//       Linking.openURL(`telprompt:${item.phone}`);
//     } else {
//       Linking.openURL(`tel:${item.phone}`);
//     }
//   };

//   return (
//     <View style={styles.root}>
//       <LinearGradient
//         colors={['#0033ff', '#6bc1ff']}
//         style={{ height: 150 }}
//       />

//       <View style={{ alignItems: 'center' }}>
//         <Image
//           style={{ width: 100, height: 100, borderRadius: 50, marginTop: -50 }}
//           source={{ uri: item.picture }}
//         />
//       </View>

//       <View style={{ alignItems: 'center', margin: 15 }}>
//         <Text style={{ fontSize: 25 }}>{item.name}</Text>
//         <Text style={{ fontSize: 18 }}>{item.position}</Text>
//       </View>

//       <Card
//         style={styles.mycard}
//         onPress={() => {
//           Linking.openURL(`mailto:${item.email}`);
//         }}
//       >
//         <View style={styles.cardContent}>
//           <MaterialIcons name="email" size={32} color="#006aff" />
//           <Text style={styles.mytext}>{item.email}</Text>
//         </View>
//       </Card>

//       <Card style={styles.mycard} onPress={() => openDial()}>
//         <View style={styles.cardContent}>
//           <Entypo name="phone" size={32} color="#006aff" />
//           <Text style={styles.mytext}>{item.phone}</Text>
//         </View>
//       </Card>

//       <Card style={styles.mycard}>
//         <View style={styles.cardContent}>
//           <MaterialIcons name="attach-money" size={32} color="#006aff" />
//           <Text style={styles.mytext}>{item.salary}</Text>
//         </View>
//       </Card>

//       <View style={styles.buttonView}>
//         <Button
//           icon="account-edit"
//           mode="contained"
//           theme={theme}
//           onPress={() => console.log('edit')}
//         >
//           Edit
//         </Button>
//         <Button
//           icon="delete"
//           mode="contained"
//           buttonColor="red"
//           onPress={() => console.log('fire employee')}
//         >
//           Fire employee
//         </Button>
//       </View>
//     </View>
//   );
// };

// export default Profile;

// const theme = {
//   colors: {
//     primary: '#006aff',
//   },
// };

// const styles = StyleSheet.create({
//   root: {
//     flex: 1,
//   },
//   mycard: {
//     margin: 3,
//   },
//   cardContent: {
//     flexDirection: 'row',
//     padding: 8,
//     alignItems: 'center',
//   },
//   mytext: {
//     fontSize: 18,
//     marginTop: 3,
//     marginLeft: 5,
//   },
//   buttonView: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     padding: 10,
//   },
// });
import React from 'react';
import { Image, Linking, Platform, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Button, Card } from 'react-native-paper';
import { Entypo, MaterialIcons } from '@expo/vector-icons';

const Profile = ({ route }) => {
  const { item } = route.params;

  const openDial = () => {
    if (Platform.OS === 'ios') {
      Linking.openURL(`telprompt:${item.phone}`);
    } else {
      Linking.openURL(`tel:${item.phone}`);
    }
  };

  return (
    <View style={styles.root}>
      <LinearGradient
        colors={['#0033ff', '#6bc1ff']}
        style={{ height: 200 }}
      />

      <View style={{ alignItems: 'center' }}>
        <Image
          style={{ width: 150, height: 150, borderRadius: 75, marginTop: -75 }}
          source={{ uri: item.picture }}
        />
      </View>

      <View style={{ alignItems: 'center', margin: 15 }}>
        <Text style={{ fontSize: 25 }}>{item.name}</Text>
        <Text style={{ fontSize: 18 }}>{item.position}</Text>
      </View>

      <Card
        style={styles.mycard}
        onPress={() => {
          Linking.openURL(`mailto:${item.email}`);
        }}
      >
        <View style={styles.cardContent}>
          <MaterialIcons name="email" size={32} color="#006aff" />
          <Text style={styles.mytext}>{item.email}</Text>
        </View>
      </Card>

      <Card style={styles.mycard} onPress={() => openDial()}>
        <View style={styles.cardContent}>
          <Entypo name="phone" size={32} color="#006aff" />
          <Text style={styles.mytext}>{item.phone}</Text>
        </View>
      </Card>

      <Card style={styles.mycard}>
        <View style={styles.cardContent}>
          <MaterialIcons name="attach-money" size={32} color="#006aff" />
          <Text style={styles.mytext}>{item.salary}</Text>
        </View>
      </Card>

      <View style={styles.buttonView}>
        <Button
          icon="account-edit"
          mode="contained"
          theme={theme}
          onPress={() => console.log('edit')}
        >
          Edit
        </Button>
        <Button
          icon="delete"
          mode="contained"
          buttonColor="red"
          onPress={() => console.log('fire employee')}
        >
          Fire employee
        </Button>
      </View>
    </View>
  );
};

export default Profile;

const theme = {
  colors: {
    primary: '#006aff',
  },
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  mycard: {
    margin: 3,
  },
  cardContent: {
    flexDirection: 'row',
    padding: 8,
    alignItems: 'center',
  },
  mytext: {
    fontSize: 18,
    marginTop: 3,
    marginLeft: 5,
  },
  buttonView: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 10,
  },
});