import { useState } from 'react';
import { View, TextInput, Pressable, Text, StyleSheet } from 'react-native';

export default function AddTask({ onAdd }) {
  const [text, setText] = useState('');

  const handleSubmit = () => {
    if (text.trim() === '') return; // on refuse une tâche vide
    onAdd(text.trim());
    setText(''); // on vide le champ
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>New task</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter a task..."
        value={text}
        onChangeText={setText}
        onSubmitEditing={handleSubmit}
      />
      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={handleSubmit}
      >
        <Text style={styles.buttonText}>Add task</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#fff', padding: 20, borderRadius: 16 },
  heading: { fontSize: 18, fontWeight: '700', marginBottom: 12 },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 12,
    marginBottom: 14,
    fontSize: 15,
  },
  button: {
    backgroundColor: '#5BC489',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonPressed: { opacity: 0.8 },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});