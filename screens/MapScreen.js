import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Alert 
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function MapScreen() {
  const [savedLocations, setSavedLocations] = useState([]);

  // Load saved locations from storage
  useEffect(() => {
    loadLocations();
  }, []);

  // Function to load locations from AsyncStorage
  const loadLocations = async () => {
    try {
      const data = await AsyncStorage.getItem('locations');
      if (data) {
        setSavedLocations(JSON.parse(data));
      }
    } catch (error) {
      console.log('Error loading locations:', error);
    }
  };

  // Function to save a new location
  const saveLocation = async (coordinate) => {
    try {
      const newLocations = [...savedLocations, coordinate];
      setSavedLocations(newLocations);
      await AsyncStorage.setItem('locations', JSON.stringify(newLocations));
      Alert.alert('Success', 'Location saved!');
    } catch (error) {
      console.log('Error saving location:', error);
    }
  };

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 37.78825, 
          longitude: -122.4324, 
          latitudeDelta: 0.05, 
          longitudeDelta: 0.05,
        }}
        onPress={(event) => saveLocation(event.nativeEvent.coordinate)}
      >
        {/* Display Saved Markers */}
        {savedLocations.map((location, index) => (
          <Marker 
            key={index} 
            coordinate={location} 
            title={`Saved Location ${index + 1}`} 
          />
        ))}
      </MapView>

      {/* Clear Button */}
      <TouchableOpacity 
        style={styles.clearButton} 
        onPress={async () => {
          await AsyncStorage.removeItem('locations');
          setSavedLocations([]);
          Alert.alert('Cleared', 'All saved locations removed.');
        }}
      >
        <Text style={styles.buttonText}>Clear All Locations</Text>
      </TouchableOpacity>
    </View>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  clearButton: {
    position: 'absolute',
    bottom: 20,
    alignSelf: 'center',
    backgroundColor: '#ff3b30',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
