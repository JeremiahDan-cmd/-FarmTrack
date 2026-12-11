import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Pressable,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';

import db from '../database/db';

export default function MapScreen() {
  const [markers, setMarkers] = useState([]);
  const [name, setName] = useState('');
  const [type, setType] = useState('Field');
  const [position, setPosition] = useState(null);
  const [mapSize, setMapSize] = useState({
    width: 1,
    height: 1,
  });

  const types = ['Field', 'Equipment', 'Storage', 'Other'];

  useEffect(() => {
    loadMarkers();
  }, []);

  function loadMarkers() {
    setMarkers(
      db.getAllSync('SELECT * FROM markers ORDER BY id DESC')
    );
  }

  function selectPosition(event) {
    const { locationX, locationY } = event.nativeEvent;

    setPosition({
      x: locationX / mapSize.width,
      y: locationY / mapSize.height,
    });
  }

  function saveMarker() {
    if (!name.trim() || !position) {
      Alert.alert(
        'Missing Information',
        'Enter a marker name and tap a location on the map.'
      );
      return;
    }

    db.runSync(
      'INSERT INTO markers (name, type, x, y) VALUES (?, ?, ?, ?)',
      [name.trim(), type, position.x, position.y]
    );

    setName('');
    setPosition(null);
    loadMarkers();
  }

  function deleteMarker(id) {
    Alert.alert('Delete Marker', 'Remove this farm location?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          db.runSync('DELETE FROM markers WHERE id = ?', [id]);
          loadMarkers();
        },
      },
    ]);
  }

  function markerIcon(markerType) {
    switch (markerType) {
      case 'Field':
        return '🌱';
      case 'Equipment':
        return '🚜';
      case 'Storage':
        return '🏠';
      default:
        return '📍';
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Farm Map</Text>

      <Text style={styles.subtitle}>
        Tap the map to select a location for your marker.
      </Text>

      <Pressable
        style={styles.map}
        onPress={selectPosition}
        onLayout={(event) => {
          const { width, height } = event.nativeEvent.layout;
          setMapSize({ width, height });
        }}
      >
        <View style={styles.mapBackground} pointerEvents="none">
          <View style={styles.mapRow}>
            <View style={styles.field}>
              <Text style={styles.fieldText}>North Field</Text>
            </View>

            <View style={styles.field}>
              <Text style={styles.fieldText}>East Field</Text>
            </View>
          </View>

          <View style={styles.road} />

          <View style={styles.mapRow}>
            <View style={styles.field}>
              <Text style={styles.fieldText}>South Field</Text>
            </View>

            <View style={styles.storage}>
              <Text style={styles.fieldText}>Storage Area</Text>
            </View>
          </View>
        </View>

        {markers.map((marker) => (
          <View
            key={marker.id}
            pointerEvents="none"
            style={[
              styles.marker,
              {
                left: marker.x * mapSize.width - 15,
                top: marker.y * mapSize.height - 15,
              },
            ]}
          >
            <Text style={styles.markerIcon}>
              {markerIcon(marker.type)}
            </Text>
          </View>
        ))}

        {position && (
          <View
            pointerEvents="none"
            style={[
              styles.marker,
              {
                left: position.x * mapSize.width - 15,
                top: position.y * mapSize.height - 15,
              },
            ]}
          >
            <Text style={styles.markerIcon}>📍</Text>
          </View>
        )}
      </Pressable>

      <View style={styles.form}>
        <Text style={styles.heading}>Add Marker</Text>

        <TextInput
          style={styles.input}
          placeholder="Location name"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Marker Type</Text>

        <View style={styles.types}>
          {types.map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.typeButton,
                type === item && styles.selectedType,
              ]}
              onPress={() => setType(item)}
            >
              <Text
                style={[
                  styles.typeText,
                  type === item && styles.selectedText,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.subtitle}>
          {position
            ? 'Location selected'
            : 'Tap the map to select a location'}
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={saveMarker}
        >
          <Text style={styles.buttonText}>Save Marker</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.heading}>
        Saved Locations ({markers.length})
      </Text>

      {markers.length === 0 && (
        <Text style={styles.subtitle}>
          No markers have been added yet.
        </Text>
      )}

      {markers.map((marker) => (
        <View key={marker.id} style={styles.card}>
          <Text style={styles.locationName}>
            {markerIcon(marker.type)} {marker.name}
          </Text>

          <Text style={styles.subtitle}>{marker.type}</Text>

          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => deleteMarker(marker.id)}
          >
            <Text style={styles.buttonText}>Delete Marker</Text>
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
    marginBottom: 15,
  },
  map: {
    height: 280,
    backgroundColor: '#d9dfc4',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#52745b',
  },
  mapBackground: {
    flex: 1,
    padding: 10,
  },
  mapRow: {
    flex: 1,
    flexDirection: 'row',
    gap: 10,
  },
  field: {
    flex: 1,
    backgroundColor: '#9fbe79',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  storage: {
    flex: 1,
    backgroundColor: '#c6a77c',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fieldText: {
    color: '#244c35',
    fontWeight: 'bold',
    fontSize: 13,
  },
  road: {
    height: 15,
    backgroundColor: '#b5aa91',
    marginVertical: 8,
  },
  marker: {
    position: 'absolute',
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markerIcon: {
    fontSize: 24,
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
    marginBottom: 15,
    color: '#222222',
  },
  label: {
    fontWeight: 'bold',
    color: '#244c35',
    marginBottom: 10,
  },
  types: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 15,
  },
  typeButton: {
    backgroundColor: '#e5ebe2',
    padding: 10,
    borderRadius: 8,
  },
  selectedType: {
    backgroundColor: '#244c35',
  },
  typeText: {
    color: '#244c35',
  },
  selectedText: {
    color: '#ffffff',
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
  locationName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#244c35',
    marginBottom: 8,
  },
  deleteButton: {
    backgroundColor: '#b83b3b',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
});