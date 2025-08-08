// src/screens/AddTaskScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Platform,
  StyleSheet,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useNavigation } from '@react-navigation/native';
import { useTodo } from '../contexts/TodoContext';
import uuid from 'react-native-uuid'; // ID generator
import { Picker } from '@react-native-picker/picker';

const AddTaskScreen = () => {
  const [taskName, setTaskName] = useState('');
  const [date, setDate] = useState(new Date());
  const [taskType, setTaskType] = useState<'High' | 'Urgent' | 'Quick'>('Quick'); // State for task type
  const [showDatePicker, setShowDatePicker] = useState(false);

  const { addTask } = useTodo();
  const navigation = useNavigation();

  // Handle date picker change
  const onChangeDate = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  // Handle saving task
  const handleSave = () => {
    if (!taskName.trim()) return;

    const newTask = {
      id: uuid.v4().toString(),
      title: taskName,
      date: date.toISOString(),
      type: taskType,  // Include selected task type
      isDone: false,    // Default status is 'not done'
    };

    addTask(newTask); // Add task to context
    navigation.goBack(); // Go back to previous screen
  };

  return (
    <View style={styles.container}>
      {/* Task Name */}
      <Text style={styles.label}>Tên Task</Text>
      <TextInput
        style={styles.input}
        placeholder="Nhập tên task"
        value={taskName}
        onChangeText={setTaskName}
      />

      {/* Date Picker */}
      <Text style={styles.label}>Chọn ngày</Text>
      <TouchableOpacity
        style={styles.dateButton}
        onPress={() => setShowDatePicker(true)}
      >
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

      {/* Task Type Picker */}
      <Text style={styles.label}>Chọn loại task</Text>
      <Picker
        selectedValue={taskType}
        onValueChange={(value) => setTaskType(value as 'High' | 'Urgent' | 'Quick')}
        style={styles.picker}
      >
        <Picker.Item label="High Priority" value="High" />
        <Picker.Item label="Urgent" value="Urgent" />
        <Picker.Item label="Quick Task" value="Quick" />
      </Picker>

      {/* Save Button */}
      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>Lưu Task</Text>
      </TouchableOpacity>
    </View>
  );
};

export default AddTaskScreen;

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
    backgroundColor: '#3f86a6',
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
