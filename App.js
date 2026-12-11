import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { initializeDatabase } from './database/db';

import DashboardScreen from './screens/DashboardScreen';
import MapScreen from './screens/MapScreen';
import InventoryScreen from './screens/InventoryScreen';
import TasksScreen from './screens/TasksScreen';
import HarvestScreen from './screens/HarvestScreen';
import PlantingScreen from './screens/PlantingScreen';

const Stack = createNativeStackNavigator();

initializeDatabase();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Dashboard"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#244c35',
          },
          headerTintColor: '#ffffff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          contentStyle: {
            backgroundColor: '#f4f7f2',
          },
        }}
      >
        <Stack.Screen name="Dashboard" component={DashboardScreen}
          options={{ title: 'FarmTrack' }} />
        <Stack.Screen name="Farm Map" component={MapScreen} />
        <Stack.Screen name="Inventory" component={InventoryScreen} />
        <Stack.Screen name="Task Manager" component={TasksScreen} />
        <Stack.Screen name="Harvest Log" component={HarvestScreen} />
        <Stack.Screen name="Planting Records" component={PlantingScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}