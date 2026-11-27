// // // // import { StatusBar } from 'expo-status-bar';
// // // // import { StyleSheet, View } from 'react-native';
// // // // import { PaperProvider } from 'react-native-paper';
// // // // import CreateEmployee from './src/screens/CreateEmployee';
// // // // import Profile from './src/screens/Profile';


// // // // export default function App() {
// // // //   return (
// // // //     <PaperProvider>
// // // //       <View style={styles.container}>
// // // //         <CreateEmployee />
// // // //         <StatusBar style="auto" />
// // // //       </View>
// // // //     </PaperProvider>
// // // //   );
// // // // }

// // // // const styles = StyleSheet.create({
// // // //   container: {
// // // //     flex: 1,
// // // //     backgroundColor: '#fff',
// // // //     justifyContent: 'center',
// // // //   },
// // // // });
// // // import { StatusBar } from 'expo-status-bar';
// // // import { StyleSheet, View } from 'react-native';
// // // import { PaperProvider } from 'react-native-paper';
// // // import CreateEmployee from './src/screens/CreateEmployee';
// // // import Profile from './src/screens/Profile';
// // // import { NavigationContainer } from '@react-navigation/native';
// // // import {createNativeStackNavigator} from '@react-navigation/stack';
// // // const stack = createNativeStackNavigator();

// // //  function App() {
// // //   return (
// // //     <PaperProvider>
// // //       <View style={styles.container}>
// // //         <stack.navigator>
// // //           <stack.Screens name="Home" component={Home}/>
// // //           <stack.Screens name="Create" component={CreateEmployee}/>
// // //           <stack.Screens name="Profile" component={Profile}/>
      
// // //         </stack.navigator>
// // //         <Profile />
// // //         <StatusBar style="auto" />
// // //       </View>
// // //     </PaperProvider>
// // //   );
// // // }
// // // export default () =>{
// // //   return(
// // //     <NavigationContainer>
// // //       <app />
// // //     </NavigationContainer>
// // //   )
// // // }

// // // const styles = StyleSheet.create({
// // //   container: {
// // //     flex: 1,
// // //     backgroundColor: '#fff',
// // //   },
// // // });
// // import { StatusBar } from 'expo-status-bar';
// // import { PaperProvider } from 'react-native-paper';
// // import { NavigationContainer } from '@react-navigation/native';
// // // import { createStackNavigator } from '@react-navigation/stack';
// // //import { createNativeStackNavigator } from '@react-navigation/native-stack';

// // import Home from './src/screens/Home';
// // import CreateEmployee from './src/screens/CreateEmployee';
// // import Profile from './src/screens/Profile';
// // import { createNativeStackNavigator } from '@react-navigation/native-stack';
// // const Stack = createNativeStackNavigator();



// // function App() {
// //   return (
// //     <PaperProvider>
// //       <NavigationContainer>
// //         <Stack.Navigator initialRouteName="Home">
// //           <Stack.Screen 
// //           name="Home" 
// //           component={Home}
// //           options={ myOptions

// //           } 
// //           />
// //           <Stack.Screen 
// //           name="Create"
// //           component={CreateEmployee}
// //           options={{...myOptions, title: "Create Employee"}}
// //           />
// //           <Stack.Screen name="Profile" component={Profile} />
// //         </Stack.Navigator>
// //         <StatusBar style="auto" />
// //       </NavigationContainer>
// //     </PaperProvider>
// //   );
// // }
// import { StatusBar } from 'expo-status-bar';
// import { PaperProvider } from 'react-native-paper';
// import { NavigationContainer } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';

// import Home from './src/screens/Home';
// import CreateEmployee from './src/screens/CreateEmployee';
// import Profile from './src/screens/Profile';

// const Stack = createNativeStackNavigator();

// const myOptions = {
//   title: 'My Employees',
//   headerTintColor: 'white',
//   headerStyle: {
//     backgroundColor: '#006aff',
//   },
// };

// function App() {
//   return (
//     <PaperProvider>
//       <NavigationContainer>
//         <Stack.Navigator initialRouteName="Home">
//           <Stack.Screen
//             name="Home"
//             component={Home}
//             options={myOptions}
//           />
//           <Stack.Screen
//             name="Create"
//             component={CreateEmployee}
//             options={{ ...myOptions, title: 'Create Employee' }}
//           />
//           <Stack.Screen
//             name="Profile"
//             component={Profile}
//             options={{ ...myOptions, title: 'Profile' }}
//           />
//         </Stack.Navigator>
//         <StatusBar style="auto" />
//       </NavigationContainer>
//     </PaperProvider>
//   );
// }

// export default App;

import { StatusBar } from 'expo-status-bar';
import { PaperProvider } from 'react-native-paper';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Home from './src/screens/Home';
import CreateEmployee from './src/screens/CreateEmployee';
import Profile from './src/screens/Profile';

const Stack = createNativeStackNavigator();

const myOptions = {
  title: 'My Employees',
  headerTintColor: 'white',
  headerStyle: {
    backgroundColor: '#006aff',
  },
};

function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen name="Home" component={Home} options={myOptions} />
          <Stack.Screen
            name="Create"
            component={CreateEmployee}
            options={{ ...myOptions, title: 'Create Employee' }}
          />
          <Stack.Screen
            name="Profile"
            component={Profile}
            options={{ ...myOptions, title: 'Profile' }}
          />
        </Stack.Navigator>
        <StatusBar style="auto" />
      </NavigationContainer>
    </PaperProvider>
  );
}

export default App;