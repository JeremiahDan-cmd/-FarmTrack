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

export default function InventoryScreen() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState('');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadInventory();
  }, []);

  function loadInventory() {
    const results = db.getAllSync(
      'SELECT * FROM inventory ORDER BY id DESC'
    );
    setItems(results);
  }

  function clearForm() {
    setName('');
    setQuantity('');
    setUnit('');
    setEditingId(null);
  }

  function saveItem() {
    if (
      !name.trim() ||
      !quantity.trim() ||
      !unit.trim() ||
      !Number.isFinite(Number(quantity)) ||
      Number(quantity) < 0
    ) {
      Alert.alert('Invalid Input', 'Enter valid supply information.');
      return;
    }

    if (editingId !== null) {
      db.runSync(
        'UPDATE inventory SET name = ?, quantity = ?, unit = ? WHERE id = ?',
        [name.trim(), Number(quantity), unit.trim(), editingId]
      );
    } else {
      db.runSync(
        'INSERT INTO inventory (name, quantity, unit) VALUES (?, ?, ?)',
        [name.trim(), Number(quantity), unit.trim()]
      );
    }

    clearForm();
    loadInventory();
  }

  function editItem(item) {
    setName(item.name);
    setQuantity(String(item.quantity));
    setUnit(item.unit);
    setEditingId(item.id);
  }

  function deleteItem(id) {
    Alert.alert(
      'Delete Supply',
      'Are you sure you want to delete this supply?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            db.runSync(
              'DELETE FROM inventory WHERE id = ?',
              [id]
            );

            if (editingId === id) {
              clearForm();
            }

            loadInventory();
          },
        },
      ]
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Farm Inventory</Text>

      <Text style={styles.subtitle}>
        Manage your farm supplies and quantities.
      </Text>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Supply name"
          value={name}
          onChangeText={setName}
        />

        <TextInput
          style={styles.input}
          placeholder="Quantity"
          keyboardType="decimal-pad"
          value={quantity}
          onChangeText={setQuantity}
        />

        <TextInput
          style={styles.input}
          placeholder="Unit (bags, lbs, gallons)"
          value={unit}
          onChangeText={setUnit}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={saveItem}
        >
          <Text style={styles.buttonText}>
            {editingId !== null ? 'Update Supply' : 'Add Supply'}
          </Text>
        </TouchableOpacity>

        {editingId !== null && (
          <TouchableOpacity onPress={clearForm}>
            <Text style={styles.cancel}>Cancel Editing</Text>
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.heading}>
        Current Supplies ({items.length})
      </Text>

      {items.length === 0 && (
        <Text style={styles.subtitle}>
          No supplies have been added yet.
        </Text>
      )}

      {items.map((item) => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.itemName}>{item.name}</Text>

          <Text style={styles.details}>
            Quantity: {item.quantity} {item.unit}
          </Text>

          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.editButton}
              onPress={() => editItem(item)}
            >
              <Text style={styles.buttonText}>Edit</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => deleteItem(item.id)}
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
    backgroundColor: '#ffffff',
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
  itemName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#244c35',
  },
  details: {
    fontSize: 15,
    color: '#555555',
    marginTop: 8,
  },
  actions: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 10,
  },
  editButton: {
    backgroundColor: '#52745b',
    padding: 10,
    borderRadius: 8,
    flex: 1,
    alignItems: 'center',
  },
  deleteButton: {
    backgroundColor: '#b83b3b',
    padding: 10,
    borderRadius: 8,
    flex: 1,
    alignItems: 'center',
  },
  cancel: {
    textAlign: 'center',
    color: '#666666',
    marginTop: 12,
  },
});