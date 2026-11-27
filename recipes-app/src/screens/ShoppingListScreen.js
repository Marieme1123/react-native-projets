import { useState } from 'react';
import { View, Text, FlatList, Modal, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';

import Header from '../components/Header';
import TaskCounter from '../components/TaskCounter';
import TaskItem from '../components/TaskItem';
import AddTask from '../components/AddTask';
import FAB from '../components/FAB';
import {
  addItem, toggleItem, deleteItem,
  selectShoppingItems, selectShoppingCreated, selectShoppingCompleted,
} from '../redux/store';

export default function ShoppingListScreen() {
  const dispatch = useDispatch();
  const items = useSelector(selectShoppingItems);
  const created = useSelector(selectShoppingCreated);
  const completed = useSelector(selectShoppingCompleted);
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header />
      <TaskCounter
        created={created}
        completed={completed}
        createdLabel="Tâches créées"
        completedLabel="Tâches effectuées"
      />

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            showDeleteAlways
            onToggle={(id) => dispatch(toggleItem(id))}
            onDelete={(id) => dispatch(deleteItem(id))}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Votre liste est vide. Ajoutez des ingrédients depuis une recette.
          </Text>
        }
      />

      <FAB color="#F5A623" onPress={() => setModalVisible(true)} />

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable style={styles.overlay} onPress={() => setModalVisible(false)}>
          <View onStartShouldSetResponder={() => true}>
            <AddTask
              onAdd={(title) => {
                dispatch(addItem(title));
                setModalVisible(false);
              }}
            />
          </View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 24, paddingTop: 16 },
  empty: { textAlign: 'center', color: '#888', marginTop: 40 },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end', padding: 16 },
});