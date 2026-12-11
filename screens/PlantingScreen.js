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

export default function PlantingScreen() {
  const [plantings, setPlantings] = useState([]);
  const [crop, setCrop] = useState('');
  const [quantity, setQuantity] = useState('');
  const [date, setDate] = useState('');

  useEffect(() => {
    loadPlantings();
  }, []);

  function loadPlantings() {
    setPlantings(
      db.getAllSync('SELECT * FROM plantings ORDER BY id DESC')
    );
  }

  function addPlanting() {
    if (
      !crop.trim() ||
      !quantity.trim() ||
      !date.trim() ||
      !Number.isSafeInteger(Number(quantity)) ||
      Number(quantity) <= 0
    ) {
      Alert.alert(
        'Invalid Input',
        'Enter a crop name, positive whole number, and planting date.'
      );
      return;
    }

    db.runSync(
      'INSERT INTO plantings (crop, quantity, date) VALUES (?, ?, ?)',
      [crop.trim(), Number(quantity), date.trim()]
    );

    setCrop('');
    setQuantity('');
    setDate('');
    loadPlantings();
  }

  function deletePlanting(id) {
    Alert.alert(
      'Delete Planting',
      'Remove this planting record?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            db.runSync(
              'DELETE FROM plantings WHERE id = ?',
              [id]
            );
            loadPlantings();
          },
        },
      ]
    );
  }

  const totalPlants = plantings.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Planting Records</Text>

      <Text style={styles.subtitle}>
        Track crops and the number of plants planted.
      </Text>

      <View style={styles.summary}>
        <Text style={styles.total}>
          {totalPlants.toLocaleString()}
        </Text>

        <Text style={styles.summaryLabel}>
          Total Plants Planted
        </Text>
      </View>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Crop name"
          value={crop}
          onChangeText={setCrop}
        />

        <TextInput
          style={styles.input}
          placeholder="Number of plants"
          keyboardType="number-pad"
          value={quantity}
          onChangeText={setQuantity}
        />

        <TextInput
          style={styles.input}
          placeholder="Planting date (YYYY-MM-DD)"
          value={date}
          onChangeText={setDate}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={addPlanting}
        >
          <Text style={styles.buttonText}>
            Add Planting Record
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.heading}>
        Planting History ({plantings.length})
      </Text>

      {plantings.length === 0 && (
        <Text style={styles.subtitle}>
          No planting records have been added yet.
        </Text>
      )}

      {plantings.map((item) => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.cropName}>
            🌱 {item.crop}
          </Text>

          <Text style={styles.details}>
            Plants: {item.quantity}
          </Text>

          <Text style={styles.details}>
            Planting Date: {item.date}
          </Text>

          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => deletePlanting(item.id)}
          >
            <Text style={styles.buttonText}>
              Delete Record
            </Text>
          </TouchableOpacity>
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
    backgroundColor: '#244c35',
    padding: 25,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  total: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  summaryLabel: {
    color: '#d6e9d7',
    marginTop: 5,
    fontSize: 15,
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
  cropName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#244c35',
  },
  details: {
    fontSize: 14,
    color: '#666666',
    marginTop: 8,
  },
  deleteButton: {
    backgroundColor: '#b83b3b',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 15,
  },
});