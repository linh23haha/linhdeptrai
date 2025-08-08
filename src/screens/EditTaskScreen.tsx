// src/screens/EditTaskScreen.tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Platform,
  StyleSheet,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useTodo } from '../contexts/TodoContext';
import { Picker } from '@react-native-picker/picker';
import type { Task } from '../contexts/TodoContext';
import type { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackParamList = {
  AddTask: undefined;
  EditTask: Task;
};

type EditTaskScreenProps = NativeStackScreenProps<RootStackParamList, 'EditTask'>;

const EditTaskScreen = ({ route }: EditTaskScreenProps) => {
  const { params } = route;
  const taskToEdit = params as Task;

  const [taskName, setTaskName] = useState(taskToEdit?.title || '');
  const [date, setDate] = useState(taskToEdit?.date ? new Date(taskToEdit.date) : new Date());
  const [taskType, setTaskType] = useState(taskToEdit?.type || 'Quick');
  const [showDatePicker, setShowDatePicker] = useState(false);

  const { updateTask } = useTodo();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  useEffect(() => {
    if (taskToEdit) {
      setTaskName(taskToEdit.title);
      setDate(new Date(taskToEdit.date));
      setTaskType(taskToEdit.type);
    }
  }, [taskToEdit]);
  
  const onChangeDate = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setDate(selectedDate);
    }
  };
  
  const handleSave = () => {
    if (!taskName.trim()) return;
  
    const updatedTask: Task = {
      ...taskToEdit,
      title: taskName,
      date: date.toISOString(),
      type: taskType,
    };
  
    updateTask(updatedTask);
    navigation.goBack();
  };
  
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Tên Task</Text>
      <TextInput
        style={styles.input}
        value={taskName}
        onChangeText={setTaskName}
      />
  
      <Text style={styles.label}>Chọn ngày</Text>
      <TouchableOpacity style={styles.dateButton} onPress={() => setShowDatePicker(true)}>
        <Text style={styles.dateText}>{date.toLocaleDateString()}</Text>
      </TouchableOpacity>
      {showDatePicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display="default"
          onChange={onChangeDate}
        />
      )}
  
      <Text style={styles.label}>Chọn loại task</Text>
      <Picker
        selectedValue={taskType}
        onValueChange={(value) => setTaskType(value as Task['type'])}
        style={styles.picker}
      >
        <Picker.Item label="High Priority" value="High" />
        <Picker.Item label="Urgent" value="Urgent" />
        <Picker.Item label="Quick Task" value="Quick" />
      </Picker>
  
      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>Cập nhật Task</Text>
      </TouchableOpacity>
    </View>
  );
  
};

export default EditTaskScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 8,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  dateButton: {
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#f1f1f1',
    alignItems: 'center',
  },
  dateText: {
    fontSize: 16,
    color: '#333',
  },
  picker: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 12,
    marginVertical: 20,
    backgroundColor: '#f9f9f9',
  },
  saveButton: {
    marginTop: 40,
    backgroundColor: '#28a745', // Màu xanh lá cây cho nút lưu
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});