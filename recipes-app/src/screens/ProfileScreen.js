import { View, Text, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { selectRecipes, selectShoppingCreated } from '../redux/store';

export default function ProfileScreen() {
  const recipes = useSelector(selectRecipes);
  const itemsCount = useSelector(selectShoppingCreated);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profil</Text>
      <Text style={styles.line}>Recettes chargées : {recipes.length}</Text>
      <Text style={styles.line}>Ingrédients dans la liste : {itemsCount}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 16 },
  line: { fontSize: 16, color: '#444', marginBottom: 6 },
});