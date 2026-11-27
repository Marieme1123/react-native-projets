import { View, Text, StyleSheet } from 'react-native';

const pad = (n) => String(n).padStart(2, '0'); // 4 → "04"

export default function TaskCounter({
  created,
  completed,
  createdLabel = 'Created tasks',
  completedLabel = 'Completed tasks',
}) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.number}>{pad(created)}</Text>
        <Text style={styles.label}>{createdLabel}</Text>
      </View>
      <View style={styles.right}>
        <Text style={styles.number}>{pad(completed)}</Text>
        <Text style={styles.label}>{completedLabel}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  right: { alignItems: 'flex-end' },
  number: { fontSize: 14, fontWeight: '700', color: '#222' },
  label: { fontSize: 11, color: '#888' },
});