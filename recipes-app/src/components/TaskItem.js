import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const GREEN = '#5BC489';

export default function TaskItem({
  task,
  onToggle,
  onDelete,
  showDeleteAlways = false, // true → poubelle visible sur toutes les lignes
}) {
  return (
    <View style={styles.row}>
      {/* Zone cliquable : icône + titre → change le statut */}
      <Pressable
        style={({ pressed }) => [styles.left, pressed && styles.pressed]}
        onPress={() => onToggle(task.id)}
      >
        <Ionicons
          name={task.done ? 'checkmark-circle-outline' : 'ellipse-outline'}
          size={26}
          color={task.done ? GREEN : '#999'}
        />
        <Text style={[styles.title, task.done && styles.titleDone]}>
          {task.title}
        </Text>
      </Pressable>

      {/* Poubelle : si la tâche est terminée, ou si showDeleteAlways est activé */}
      {(task.done || showDeleteAlways) && (
        <Pressable onPress={() => onDelete(task.id)} hitSlop={10}>
          <Ionicons name="trash-outline" size={20} color="#aaa" />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  left: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  pressed: { opacity: 0.5 },
  title: { marginLeft: 12, fontSize: 15, fontWeight: '600', color: '#222' },
  titleDone: { color: '#bbb', fontWeight: '400' },
});