import { Pressable, Image, Text, View, StyleSheet } from 'react-native';

export default function RecipeCard({ recipe, onPress }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.6 }]}
      onPress={onPress}
    >
      <Image source={{ uri: recipe.image }} style={styles.image} />
      <View style={styles.titleBox}>
        <Text style={styles.title} numberOfLines={2}>
          {recipe.title}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    backgroundColor: '#fff',
  },
  image: { width: 90, height: 70, backgroundColor: '#eee' },
  titleBox: { flex: 1, paddingHorizontal: 12 },
  title: { fontSize: 14, fontWeight: '700', color: '#222' },
});