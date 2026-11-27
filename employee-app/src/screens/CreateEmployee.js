// // // import React, { useState } from 'react';
// // // import { Modal, StyleSheet, View } from 'react-native';
// // // import { Button, TextInput } from 'react-native-paper';

// // // const theme = {
// // //   colors: {
// // //     primary: 'red',
// // //   },
// // // };

// // // const CreateEmployee = () => {
// // //   const [name, setName] = useState('');
// // //   const [phone, setPhone] = useState('');
// // //   const [email, setEmail] = useState('');
// // //   const [salary, setSalary] = useState('');
// // //   const [picture, setPicture] = useState('');
// // //   const [modal, setModal] = useState(false);

// // //   return (
// // //     <View style={styles.root}>
// // //       <TextInput
// // //         label="Name"
// // //         value={name}
// // //         theme={theme}
// // //         mode="outlined"
// // //         style={styles.inputStyle}
// // //         onChangeText={(text) => setName(text)}
// // //       />
// // //       <TextInput
// // //         label="Phone"
// // //         value={phone}
// // //         theme={theme}
// // //         mode="outlined"
// // //         keyboardType="number-pad"
// // //         style={styles.inputStyle}
// // //         onChangeText={(text) => setPhone(text)}
// // //       />
// // //       <TextInput
// // //         label="Email"
// // //         value={email}
// // //         theme={theme}
// // //         mode="outlined"
// // //         keyboardType="email-address"
// // //         style={styles.inputStyle}
// // //         onChangeText={(text) => setEmail(text)}
// // //       />
// // //       <TextInput
// // //         label="Salary"
// // //         value={salary}
// // //         theme={theme}
// // //         mode="outlined"
// // //         keyboardType="number-pad"
// // //         style={styles.inputStyle}
// // //         onChangeText={(text) => setSalary(text)}
// // //       />

// // //       <Button
// // //         icon="camera"
// // //         mode="contained"
// // //         theme={theme}
// // //         style={styles.inputStyle}
// // //         onPress={() => setModal(true)}
// // //       >
// // //         press me
// // //       </Button>

// // //       <Modal
// // //         visible={modal}
// // //         animationType="slide"
// // //         transparent={true}
// // //         onRequestClose={() => setModal(false)}
// // //       >
// // //         <View style={styles.modalView}>
// // //           <Button
// // //             icon="close"
// // //             mode="contained"
// // //             theme={theme}
// // //             onPress={() => setModal(false)}
// // //           >
// // //             <view>
// // //                 <Button
// // //                 icon="gallery" mode='container' onPress={() =>setModal(false)}>
// // //                     Cancel

// // //                 </Button>
// // //             </view>
            
// // //           </Button>
// // //         </View>
// // //       </Modal>
// // //     </View>
// // //   );
// // // };

// // // export default CreateEmployee;

// // // const styles = StyleSheet.create({
// // //   root: {
// // //     width: '100%',
// // //     padding: 10,
// // //   },
// // //   inputStyle: {
// // //     marginVertical: 5,
// // //   },
// // //   modalView: {
// // //     position: 'absolute',
// // //     bottom: 2,
// // //     width: '100%',
// // //     padding: 10,
// // //     backgroundColor: '#eee',
// // //   },
// // // });

// // import React, { useState } from 'react';
// // import { Modal, StyleSheet, View } from 'react-native';
// // import { Button, TextInput } from 'react-native-paper';

// // const theme = {
// //   colors: {
// //     primary: 'red',
// //   },
// // };

// // const CreateEmployee = () => {
// //   const [name, setName] = useState('');
// //   const [phone, setPhone] = useState('');
// //   const [email, setEmail] = useState('');
// //   const [salary, setSalary] = useState('');
// //   const [picture, setPicture] = useState('');
// //   const [modal, setModal] = useState(false);

// //   return (
// //     <View style={styles.root}>
// //       <TextInput
// //         label="Name"
// //         value={name}
// //         theme={theme}
// //         mode="outlined"
// //         style={styles.inputStyle}
// //         onChangeText={(text) => setName(text)}
// //       />
// //       <TextInput
// //         label="Phone"
// //         value={phone}
// //         theme={theme}
// //         mode="outlined"
// //         keyboardType="number-pad"
// //         style={styles.inputStyle}
// //         onChangeText={(text) => setPhone(text)}
// //       />
// //       <TextInput
// //         label="Email"
// //         value={email}
// //         theme={theme}
// //         mode="outlined"
// //         keyboardType="email-address"
// //         style={styles.inputStyle}
// //         onChangeText={(text) => setEmail(text)}
// //       />
// //       <TextInput
// //         label="Salary"
// //         value={salary}
// //         theme={theme}
// //         mode="outlined"
// //         keyboardType="number-pad"
// //         style={styles.inputStyle}
// //         onChangeText={(text) => setSalary(text)}
// //       />

// //       <Button
// //         icon="camera"
// //         mode="contained"
// //         theme={theme}
// //         style={styles.inputStyle}
// //         onPress={() => setModal(true)}
// //       >
// //         upload image
// //       </Button>
      

// //       <Modal
// //         visible={modal}
// //         animationType="slide"
// //         transparent={true}
// //         onRequestClose={() => setModal(false)}
// //       >
// //         <View style={styles.modalView}>
// //           <View style={styles.modalButtonView}>
// //             <Button
// //               icon="camera"
// //               mode="contained"
// //               theme={theme}
// //               onPress={() => setModal(false)}
// //             >
// //               camera
// //             </Button>
// //             <Button
// //               icon="image"
// //               mode="contained"
// //               theme={theme}
// //               onPress={() => setModal(false)}
// //             >
// //               gallery
// //             </Button>
// //           </View>
// //           <Button theme={theme} onPress={() => setModal(false)}>
// //             Cancel
// //           </Button>
// //         </View>
// //       </Modal>
// //     </View>
// //   );
// // };

// // export default CreateEmployee;

// // const styles = StyleSheet.create({
// //   root: {
// //     width: '100%',
// //     padding: 10,
// //   },
// //   inputStyle: {
// //     marginVertical: 5,
// //   },
// //   modalView: {
// //     position: 'absolute',
// //     bottom: 2,
// //     width: '100%',
// //     padding: 10,
// //     backgroundColor: '#eee',
// //   },
// //   modalButtonView: {
// //     flexDirection: 'row',
// //     justifyContent: 'space-around',
// //     padding: 10,
// //   },
// // });
// import React, { useState } from 'react';
// import { Modal, StyleSheet, View } from 'react-native';
// import { Button, TextInput } from 'react-native-paper';
// import  *as permissions from 'expo-permissions'
// import { ImagePickerIOS } from 'react-native';

// const theme = {
//   colors: {
//     primary: 'red',
//   },
// };

// const CreateEmployee = () => {
//   const [name, setName] = useState('');
//   const [phone, setPhone] = useState('');
//   const [email, setEmail] = useState('');
//   const [salary, setSalary] = useState('');
//   const [picture, setPicture] = useState('');
//   const [modal, setModal] = useState(false);

//   const pickFromGallery = async ()=> {
//     const {granted} = await permissions.askAsync(permissions.CAMERA_ROLL)
//     if(granted) {
//            let data = await ImagePicker.launchImageLibraryAsync()
//            mediaTypes: ImagePicker.mediaTypesOptions.images, 
//            allowsEditing: true,
//            aspect: [1,1],
//            quality:0.5
//     }else {

//     }
//   }

//   return (
//     <View style={styles.root}>
//       <TextInput
//         label="Name"
//         value={name}
//         theme={theme}
//         mode="outlined"
//         style={styles.inputStyle}
//         onChangeText={(text) => setName(text)}
//       />
//       <TextInput
//         label="Phone"
//         value={phone}
//         theme={theme}
//         mode="outlined"
//         keyboardType="number-pad"
//         style={styles.inputStyle}
//         onChangeText={(text) => setPhone(text)}
//       />
//       <TextInput
//         label="Email"
//         value={email}
//         theme={theme}
//         mode="outlined"
//         keyboardType="email-address"
//         style={styles.inputStyle}
//         onChangeText={(text) => setEmail(text)}
//       />
//       <TextInput
//         label="Salary"
//         value={salary}
//         theme={theme}
//         mode="outlined"
//         keyboardType="number-pad"
//         style={styles.inputStyle}
//         onChangeText={(text) => setSalary(text)}
//       />

//       <Button
//         icon="camera"
//         mode="contained"
//         theme={theme}
//         style={styles.inputStyle}
//         onPress={() => setModal(true)}
//       >
//         upload image
//       </Button>

//       <Button
//         icon="content-save"
//         mode="contained"
//         theme={theme}
//         style={styles.inputStyle}
//         onPress={() => console.log('save')}
//       >
//         Save
//       </Button>

//       <Modal
//         visible={modal}
//         animationType="slide"
//         transparent={true}
//         onRequestClose={() => setModal(false)}
//       >
//         <View style={styles.modalView}>
//           <View style={styles.modalButtonView}>
//             <Button
//               icon="camera"
//               mode="contained"
//               theme={theme}
//               onPress={() => setModal(false)}
//             >
//               camera
//             </Button>
//             <Button
//               icon="image"
//               mode="contained"
//               theme={theme}
//               onPress={() => setModal(false)}
//             >
//               gallery
//             </Button>
//           </View>
//           <Button theme={theme} onPress={() => setModal(false)}>
//             Cancel
//           </Button>
//         </View>
//       </Modal>
//     </View>
//   );
// };

// export default CreateEmployee;

// const styles = StyleSheet.create({
//   root: {
//     width: '100%',
//     padding: 10,
//   },
//   inputStyle: {
//     marginVertical: 5,
//   },
//   modalView: {
//     position: 'absolute',
//     bottom: 2,
//     width: '100%',
//     padding: 10,
//     backgroundColor: '#eee',
//   },
//   modalButtonView: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     padding: 10,
//   },
// });
import React, { useState } from 'react';
import { Alert, Image, Modal, StyleSheet, View } from 'react-native';
import { Button, TextInput } from 'react-native-paper';
import * as ImagePicker from 'expo-image-picker';

const theme = {
  colors: {
    primary: 'red',
  },
};

const CreateEmployee = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [salary, setSalary] = useState('');
  const [picture, setPicture] = useState('');
  const [modal, setModal] = useState(false);

  const pickFromGallery = async () => {
    const { granted } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (granted) {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.5,
      });
      if (!result.canceled) {
        setPicture(result.assets[0].uri);
        setModal(false);
      }
    } else {
      Alert.alert('Permission refusée', "Autorise l'accès à la galerie.");
    }
  };

  const pickFromCamera = async () => {
    const { granted } = await ImagePicker.requestCameraPermissionsAsync();
    if (granted) {
      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.5,
      });
      if (!result.canceled) {
        setPicture(result.assets[0].uri);
        setModal(false);
      }
    } else {
      Alert.alert('Permission refusée', "Autorise l'accès à la caméra.");
    }
  };

  return (
    <View style={styles.root}>
      <TextInput
        label="Name"
        value={name}
        theme={theme}
        mode="outlined"
        style={styles.inputStyle}
        onChangeText={(text) => setName(text)}
      />
      <TextInput
        label="Phone"
        value={phone}
        theme={theme}
        mode="outlined"
        keyboardType="number-pad"
        style={styles.inputStyle}
        onChangeText={(text) => setPhone(text)}
      />
      <TextInput
        label="Email"
        value={email}
        theme={theme}
        mode="outlined"
        keyboardType="email-address"
        style={styles.inputStyle}
        onChangeText={(text) => setEmail(text)}
      />
      <TextInput
        label="Salary"
        value={salary}
        theme={theme}
        mode="outlined"
        keyboardType="number-pad"
        style={styles.inputStyle}
        onChangeText={(text) => setSalary(text)}
      />

      <Button
        icon={picture === '' ? 'camera' : 'check'}
        mode="contained"
        theme={theme}
        style={styles.inputStyle}
        onPress={() => setModal(true)}
      >
        upload image
      </Button>

      {picture !== '' && (
        <Image source={{ uri: picture }} style={styles.preview} />
      )}

      <Button
        icon="content-save"
        mode="contained"
        theme={theme}
        style={styles.inputStyle}
        onPress={() => console.log('save')}
      >
        Save
      </Button>

      <Modal
        visible={modal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModal(false)}
      >
        <View style={styles.modalView}>
          <View style={styles.modalButtonView}>
            <Button
              icon="camera"
              mode="contained"
              theme={theme}
              onPress={() => pickFromCamera()}
            >
              camera
            </Button>
            <Button
              icon="image"
              mode="contained"
              theme={theme}
              onPress={() => pickFromGallery()}
            >
              gallery
            </Button>
          </View>
          <Button theme={theme} onPress={() => setModal(false)}>
            Cancel
          </Button>
        </View>
      </Modal>
    </View>
  );
};

export default CreateEmployee;

const styles = StyleSheet.create({
  root: {
    width: '100%',
    padding: 10,
  },
  inputStyle: {
    marginVertical: 5,
  },
  preview: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignSelf: 'center',
    marginVertical: 8,
  },
  modalView: {
    position: 'absolute',
    bottom: 2,
    width: '100%',
    padding: 10,
    backgroundColor: '#eee',
  },
  modalButtonView: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 10,
  },
});