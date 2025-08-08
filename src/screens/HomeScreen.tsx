// src/screens/HomeScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useTodo } from '../contexts/TodoContext';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Swipeable } from 'react-native-gesture-handler';
import type { Task } from '../contexts/TodoContext'; // Import kiểu Task

type RootStackParamList = {
  AddTask: undefined;
  EditTask: Task; // Thêm màn hình EditTask và kiểu dữ liệu truyền vào
};

const HomeScreen = () => {
  const { tasks, deleteTask } = useTodo();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  // ✅ Tính toán số lượng
  const total = tasks.length;
  const completed = tasks.filter(task => task.isDone).length;
  const uncompleted = total - completed;
  const highPriorityCount = tasks.filter(task => task.type === 'High').length;
  const dueDeadlineCount = tasks.filter(task => task.type === 'Urgent').length;
  const quickWinCount = tasks.filter(task => task.type === 'Quick').length;

  const renderRightActions = (taskId: string, item: Task) => (
    <View style={{ flexDirection: 'row' }}>
      <TouchableOpacity
        style={[styles.editButton, { marginRight: 10 }]}
        onPress={() => navigation.navigate('EditTask', item)} // Chuyển sang EditTask và truyền item
      >
        <Text style={styles.editButtonText}>Sửa</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => {
          Alert.alert('Xác nhận xoá', 'Bạn có chắc muốn xoá task này không?', [
            { text: 'Huỷ', style: 'cancel' },
            { text: 'Xoá', style: 'destructive', onPress: () => deleteTask(taskId) },
          ]);
        }}
        style={styles.deleteButton}
      >
        <Text style={styles.deleteButtonText}>Xoá</Text>
      </TouchableOpacity>
    </View>
  );

  const renderItem = ({ item }: { item: Task }) => (
    <Swipeable renderRightActions={() => renderRightActions(item.id, item)}>
      <TouchableOpacity style={styles.taskItem}>
        <Text style={styles.taskTitle}>{item.title}</Text>
        <Text style={styles.taskDate}>{new Date(item.date).toLocaleDateString()}</Text>
      </TouchableOpacity>
    </Swipeable>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Daily Tasks:</Text>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>High Priority</Text>
          <Text style={styles.statValue}>{highPriorityCount}</Text>
        </View>
        <View style={[styles.statCard, styles.deadlineCard]}>
          <Text style={[styles.statLabel, { color: 'red' }]}>Due Deadline</Text>
          <Text style={[styles.statValue, { color: 'red' }]}>{dueDeadlineCount}</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Quick Win</Text>
          <Text style={styles.statValue}>{quickWinCount}</Text>
        </View>
      </View>

      <View style={styles.checkCard}>
        <Text style={styles.checkTitle}>Tổng số task: {total}</Text>
        <Text style={styles.checkDescription}>
          Hoàn thành: {completed} - Chưa hoàn thành: {uncompleted}
        </Text>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={<Text>Chưa có công việc nào</Text>}
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddTask')}
      >
        <Ionicons name="add" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 40,
    paddingHorizontal: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 20,
    color: '#333',
  },

  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },

  statCard: {
    flex: 1,
    backgroundColor: '#f1f1f1',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 4,
  },

  deadlineCard: {
    backgroundColor: '#ffe5e5',
  },

  statLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 6,
  },

  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },

  checkCard: {
    backgroundColor: '#f4f4f8',
    padding: 18,
    borderRadius: 16,
    marginBottom: 40,
  },

  checkTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
    color: '#222',
  },

  checkDescription: {
    fontSize: 13,
    color: '#666',
  },

  taskItem: {
    padding: 16,
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    marginBottom: 12,
  },

  taskTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },

  taskDate: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },

  deleteButton: {
    backgroundColor: 'red',
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingHorizontal: 20,
    marginVertical: 4,
    borderRadius: 10,
  },

  deleteButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },

  editButton: {
    backgroundColor: '#007bff', // Màu xanh dương
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingHorizontal: 20,
    marginVertical: 4,
    borderRadius: 10,
  },

  editButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },

  fab: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    backgroundColor: '#3f86a6',
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
});