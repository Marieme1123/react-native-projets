import { useState } from 'react';
import {
  ScrollView, View, Text, Image, Pressable, ActivityIndicator, StyleSheet,
} from 'react-native';
import { useDispatch } from 'react-redux';
import { useRecipeDetails } from '../hooks/useRecipes';
import { addItem } from '../redux/store';

export default function RecipeDetailsScreen({ route }) {
  const { id } = route.params;
  const dispatch = useDispatch();
  const { recipe, loading, error } = useRecipeDetails(id);
  const [added, setAdded] = useState([]); // indices des ingrédients déjà ajoutés

  if (loading) return <ActivityIndicator style={{ marginTop: 60 }} size="large" />;
  if (error) return <Text style={styles.error}>Erreur : {error}</Text>;
  if (!recipe) return null;

  const steps = recipe.analyzedInstructions?.[0]?.steps ?? [];

  const handleAdd = (ingredient, index) => {
    dispatch(addItem(`Ingrédient: ${ingredient.name}`));
    setAdded((prev) => [...prev, index]);
  };

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: recipe.image }} style={styles.image} resizeMode="cover" />
      <Text style={styles.title}>{recipe.title}</Text>
      <Text style={styles.subtitle}>Prêt en {recipe.readyInMinutes} minutes</Text>

      <Text style={styles.section}>Ingrédients :</Text>
      {recipe.extendedIngredients.map((ing, index) => (
        <View key={`${ing.id}-${index}`} style={styles.ingredientRow}>
          <Text style={styles.ingredientName}>{ing.name}</Text>
          <Pressable
            disabled={added.includes(index)}
            style={({ pressed }) => [
              styles.addButton,
              added.includes(index) && styles.addButtonDone,
              pressed && { opacity: 0.6 },
            ]}
            onPress={() => handleAdd(ing, index)}
          >
            <Text style={styles.addText}>
              {added.includes(index) ? 'Ajouté ✓' : 'Ajouter'}
            </Text>
          </Pressable>
        </View>
      ))}

      {steps.length > 0 && (
        <>
          <Text style={styles.section}>Étapes :</Text>
          {steps.map((s) => (
            <Text key={s.number} style={styles.step}>
              {s.number}. {s.step}
            </Text>
          ))}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f2' },
  image: { width: '100%', height: 220 },
  title: { fontSize: 18, fontWeight: '700', textAlign: 'center', marginTop: 12, paddingHorizontal: 16 },
  subtitle: { textAlign: 'center', color: '#888', marginBottom: 12 },
  section: { fontWeight: '700', marginTop: 16, marginBottom: 6, marginHorizontal: 16 },
  ingredientRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    marginHorizontal: 16, paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#ccc',
  },
  ingredientName: { flex: 1, color: '#333' },
  addButton: {
    borderWidth: 1, borderColor: '#999', borderRadius: 4,
    paddingHorizontal: 12, paddingVertical: 4, backgroundColor: '#fff',
  },
  addButtonDone: { backgroundColor: '#dff5e6', borderColor: '#5BC489' },
  addText: { fontSize: 12 },
  step: { marginHorizontal: 16, marginBottom: 10, lineHeight: 20, color: '#333' },
  error: { margin: 20, color: '#c0392b' },
});