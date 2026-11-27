import { View, Text, FlatList, ActivityIndicator, Pressable, StyleSheet } from 'react-native';
import RecipeCard from '../components/RecipeCard';
import { useRecipes } from '../hooks/useRecipes';

export default function RecipesScreen({ navigation }) {
  const { recipes, loading, error, loadMore } = useRecipes();

  return (
    <View style={styles.container}>
      <FlatList
        data={recipes}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <RecipeCard
            recipe={item}
            onPress={() =>
              navigation.navigate('RecipeDetails', { id: item.id, title: item.title })
            }
          />
        )}
        // Chargement infini : appelé quand on approche de la fin de la liste
        onEndReached={() => !error && loadMore()}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          loading ? <ActivityIndicator style={styles.loader} size="large" /> : null
        }
        ListEmptyComponent={
          !loading && !error ? <Text style={styles.info}>Aucune recette.</Text> : null
        }
      />

      {error && (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>Erreur : {error}</Text>
          <Pressable onPress={loadMore}>
            <Text style={styles.retry}>Réessayer</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  loader: { marginVertical: 20 },
  info: { textAlign: 'center', marginTop: 40, color: '#888' },
  errorBox: { padding: 16, alignItems: 'center' },
  errorText: { color: '#c0392b', marginBottom: 6 },
  retry: { color: '#2980b9', fontWeight: '700' },
});