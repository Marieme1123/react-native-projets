import { View, Text, StyleSheet } from 'react-native';

export default function Header() {
  // Ex. : "mardi 14 septembre"
  const label = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  // Majuscule initiale : "Mardi 14 septembre"
  const text = label.charAt(0).toUpperCase() + label.slice(1);

  return (
    <View style={styles.container}>
      <Text style={styles.date}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 20 },
  date: { fontSize: 22, fontWeight: '700', color: '#222' },
});