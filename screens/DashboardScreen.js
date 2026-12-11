import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function DashboardScreen({ navigation }) {
  const features = [
    {
      title: 'Farm Map',
      description: 'Manage fields and farm locations',
      icon: '📍',
    },
    {
      title: 'Inventory',
      description: 'Manage supplies and quantities',
      icon: '📦',
    },
    {
      title: 'Task Manager',
      description: 'Organize daily farm activities',
      icon: '📋',
    },
    {
      title: 'Harvest Log',
      description: 'Record crop harvests',
      icon: '🌾',
    },
    {
      title: 'Planting Records',
      description: 'Track total plants planted',
      icon: '🌱',
    },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.banner}>
        <Text style={styles.title}>FarmTrack</Text>
        <Text style={styles.subtitle}>
          Your farm. Your records. All in one place.
        </Text>
      </View>

      <Text style={styles.heading}>Farm Management</Text>

      {features.map((feature) => (
        <TouchableOpacity
          key={feature.title}
          style={styles.card}
          onPress={() => navigation.navigate(feature.title)}
        >
          <Text style={styles.icon}>{feature.icon}</Text>

          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>
              {feature.title}
            </Text>
            <Text style={styles.description}>
              {feature.description}
            </Text>
          </View>

          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.footer}>
        Offline Ready | SQLite Local Storage
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flexGrow: 1,
    backgroundColor: '#f4f7f2',
  },
  banner: {
    backgroundColor: '#244c35',
    padding: 25,
    borderRadius: 15,
    marginBottom: 25,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  subtitle: {
    color: '#d6e9d7',
    fontSize: 14,
    marginTop: 8,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#244c35',
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },
  icon: {
    fontSize: 28,
    marginRight: 15,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#244c35',
  },
  description: {
    fontSize: 13,
    color: '#666666',
    marginTop: 4,
  },
  arrow: {
    fontSize: 28,
    color: '#244c35',
  },
  footer: {
    textAlign: 'center',
    color: '#52745b',
    marginTop: 20,
    fontSize: 13,
  },
});