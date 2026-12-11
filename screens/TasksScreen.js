import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';

import db from '../database/db';

export default function TasksScreen() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState('');

  useEffect(() => {
    loadTasks();
  }, []);

  function loadTasks() {
    setTasks(
      db.getAllSync(
        'SELECT * FROM tasks ORDER BY completed ASC, id DESC'
      )
    );
  }

  function addTask() {
    if (!title.trim()) {
      Alert.alert('Missing Information', 'Enter a task name.');
      return;
    }

    db.runSync(
      'INSERT INTO tasks (title, due_date, completed) VALUES (?, ?, ?)',
      [title.trim(), dueDate.trim(), 0]
    );

    setTitle('');
    setDueDate('');
    loadTasks();
  }

  function toggleTask(task) {
    db.runSync(
      'UPDATE tasks SET completed = ? WHERE id = ?',
      [task.completed ? 0 : 1, task.id]
    );

    loadTasks();
  }

  function deleteTask(id) {
    Alert.alert('Delete Task', 'Remove this task?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          db.runSync(
            'DELETE FROM tasks WHERE id = ?',
            [id]
          );
          loadTasks();
        },
      },
    ]);
  }

  const completedCount = tasks.filter(
    (task) => task.completed === 1
  ).length;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Task Manager</Text>

      <Text style={styles.subtitle}>
        Organize your daily farm activities.
      </Text>

      <View style={styles.summary}>
        <View style={styles.stat}>
          <Text style={styles.number}>
            {tasks.length - completedCount}
          </Text>
          <Text style={styles.statLabel}>Pending</Text>
        </View>

        <View style={styles.stat}>
          <Text style={styles.number}>
            {completedCount}
          </Text>
          <Text style={styles.statLabel}>Completed</Text>
        </View>
      </View>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Task name"
          value={title}
          onChangeText={setTitle}
        />

        <TextInput
          style={styles.input}
          placeholder="Due date (YYYY-MM-DD)"
          value={dueDate}
          onChangeText={setDueDate}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={addTask}
        >
          <Text style={styles.buttonText}>Add Task</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.heading}>
        Farm Tasks ({tasks.length})
      </Text>

      {tasks.length === 0 && (
        <Text style={styles.subtitle}>
          No tasks have been added yet.
        </Text>
      )}

      {tasks.map((task) => (
        <View key={task.id} style={styles.card}>
          <Text
            style={[
              styles.taskTitle,
              task.completed === 1 && styles.completedTitle,
            ]}
          >
            {task.title}
          </Text>

          <Text style={styles.details}>
            Due: {task.due_date || 'Not specified'}
          </Text>

          <Text style={styles.details}>
            Status: {task.completed ? 'Completed' : 'Pending'}
          </Text>

          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.completeButton}
              onPress={() => toggleTask(task)}
            >
              <Text style={styles.buttonText}>
                {task.completed ? 'Reopen' : 'Complete'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => deleteTask(task.id)}
            >
              <Text style={styles.buttonText}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flexGrow: 1,
    backgroundColor: '#f4f7f2',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#244c35',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 20,
  },
  summary: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  stat: {
    flex: 1,
    backgroundColor: '#244c35',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  number: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  statLabel: {
    color: '#d6e9d7',
    marginTop: 5,
  },
  form: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 25,
  },
  input: {
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    color: '#222222',
  },
  button: {
    backgroundColor: '#244c35',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },
  taskTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#244c35',
  },
  completedTitle: {
    textDecorationLine: 'line-through',
    color: '#888888',
  },
  details: {
    fontSize: 14,
    color: '#666666',
    marginTop: 8,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 15,
  },
  completeButton: {
    flex: 1,
    backgroundColor: '#52745b',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  deleteButton: {
    flex: 1,
    backgroundColor: '#b83b3b',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
});