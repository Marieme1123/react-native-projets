import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import RecipesScreen from '../screens/RecipesScreen';
import RecipeDetailsScreen from '../screens/RecipeDetailsScreen';
import ShoppingListScreen from '../screens/ShoppingListScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

/* Navigation en stack : Liste des recettes → Détail */
function RecipesStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="RecipesList"
        component={RecipesScreen}
        options={{ title: 'Recettes' }}
      />
      <Stack.Screen
        name="RecipeDetails"
        component={RecipeDetailsScreen}
        options={({ route }) => ({
          title: route.params.title,
          headerBackTitle: 'Recettes',
        })}
      />
    </Stack.Navigator>
  );
}

const TAB_ICONS = {
  Recettes: 'list-outline',
  Liste: 'cart-outline',
  Profil: 'person-outline',
};

/* Navigation en onglets (parent) qui contient le stack (enfant) */
export default function RootNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#F5A623',
        tabBarInactiveTintColor: '#999',
        tabBarIcon: ({ color, size }) => (
          <Ionicons name={TAB_ICONS[route.name]} size={size} color={color} />
        ),
      })}
    >
      <Tab.Screen name="Recettes" component={RecipesStack} />
      <Tab.Screen name="Liste" component={ShoppingListScreen} />
      <Tab.Screen name="Profil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}