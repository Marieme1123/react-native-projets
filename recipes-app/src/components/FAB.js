import { Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function FAB({ onPress, color = '#5BC489' }) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.fab,
        { backgroundColor: color },
        pressed && { opacity: 0.8 },
      ]}
      onPress={onPress}
    >
      <Ionicons name="add" size={28} color="#fff" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 32,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,           // ombre Android
    shadowColor: '#000',    // ombre iOS / Web
    shadowOpacity: 0.25,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
});