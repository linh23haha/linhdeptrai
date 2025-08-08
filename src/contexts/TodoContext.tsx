// src/contexts/TodoContext.tsx
import React, { createContext, useContext, useState, ReactNode } from 'react';

// ✅ Cập nhật kiểu Task
export type Task = {
  id: string;
  title: string;
  date: string;
  type: 'High' | 'Urgent' | 'Quick'; // 👈 Loại công việc
  isDone: boolean;                   // 👈 Trạng thái hoàn thành
};

type TodoContextType = {
  tasks: Task[];
  addTask: (task: Task) => void;
  deleteTask: (id: string) => void;
  updateTask: (updatedTask: Task) => void; // Thêm hàm updateTask
};

const TodoContext = createContext<TodoContextType | undefined>(undefined);

export const useTodo = () => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodo must be used within a TodoProvider');
  }
  return context;
};

export const TodoProvider = ({ children }: { children: ReactNode }) => {
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = (task: Task) => {
    setTasks((prev) => [task, ...prev]);
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const updateTask = (updatedTask: Task) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === updatedTask.id ? updatedTask : task))
    );
  };

  return (
    <TodoContext.Provider value={{ tasks, addTask, deleteTask, updateTask }}>
      {children}
    </TodoContext.Provider>
  );
};