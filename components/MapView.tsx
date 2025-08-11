import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

// The 'price' property is now optional
interface Property {
  id: string;
  title: string;
  price?: string; // Optional price field
  description: string;
  coordinate: {
    latitude: number;
    longitude: number;
  };
}

// --- Sample Data: 15 properties ---
const properties: Property[] = [
  // --- 3 Markers with Price Text ---
  {
    id: '1',
    title: 'Home in Cantt',
    price: '12.97Cr',
    description: 'A beautiful home.',
    coordinate: { latitude: 31.5122, longitude: 74.3815 },
  },
  {
    id: '2',
    title: 'Plot in DHA',
    price: '5.5Cr',
    description: 'A spacious plot.',
    coordinate: { latitude: 31.4754, longitude: 74.4021 },
  },
  {
    id: '3',
    title: 'Apartment in Gulberg',
    price: '2.3Cr',
    description: 'A modern apartment.',
    coordinate: { latitude: 31.5087, longitude: 74.3522 },
  },
  // --- 12 Simple Dot Markers (no price) ---
  { id: '4', title: 'Location 4', description: '', coordinate: { latitude: 31.5322, longitude: 74.3488 } },
  { id: '5', title: 'Location 5', description: '', coordinate: { latitude: 31.5497, longitude: 74.3436 } },
  { id: '6', title: 'Location 6', description: '', coordinate: { latitude: 31.5641, longitude: 74.3122 } },
  { id: '7', title: 'Location 7', description: '', coordinate: { latitude: 31.5826, longitude: 74.3015 } },
  { id: '8', title: 'Location 8', description: '', coordinate: { latitude: 31.4988, longitude: 74.3225 } },
  { id: '9', title: 'Location 9', description: '', coordinate: { latitude: 31.4678, longitude: 74.3664 } },
  { id: '10', title: 'Location 10', description: '', coordinate: { latitude: 31.4551, longitude: 74.3211 } },
  { id: '11', title: 'Location 11', description: '', coordinate: { latitude: 31.5735, longitude: 74.3948 } },
  { id: '12', title: 'Location 12', description: '', coordinate: { latitude: 31.5901, longitude: 74.3597 } },
  { id: '13', title: 'Location 13', description: '', coordinate: { latitude: 31.5011, longitude: 74.4150 } },
  { id: '14', title: 'Location 14', description: '', coordinate: { latitude: 31.4852, longitude: 74.2987 } },
  { id: '15', title: 'Location 15', description: '', coordinate: { latitude: 31.5218, longitude: 74.3094 } },
];


export default function MapComponent() {
  const initialRegion = {
    latitude: 31.5204,
    longitude: 74.3587,
    latitudeDelta: 0.15,
    longitudeDelta: 0.15,
  };

  return (
    <MapView style={styles.map} initialRegion={initialRegion}>
      {properties.map(property => (
        <Marker
          key={property.id}
          coordinate={property.coordinate}
          title={property.title}
          description={property.description}
          tracksViewChanges={false}
        >
          {/* Conditionally render the marker style */}
          {property.price ? (
            // Render the text marker if price exists
            <View style={styles.marker}>
              <Text style={styles.markerText}>{property.price}</Text>
            </View>
          ) : (
            // Render the simple dot marker if no price
            <View style={styles.dotMarker} />
          )}
        </Marker>
      ))}
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
  marker: {
    backgroundColor: '#EF4444',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 15,
    borderColor: '#fff',
    borderWidth: 1.5,
    elevation: 3,
  },
  markerText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  // Style for the simple red dot
  dotMarker: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#EF4444',
    borderColor: '#fff',
    borderWidth: 1.5,
  },
});