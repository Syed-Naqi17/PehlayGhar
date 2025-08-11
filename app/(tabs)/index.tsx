// app/index.tsx (or wherever your main page is)

import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';

// Import your new components
import HomeHeader from '../../components/Header';
import MapComponent from '../../components/MapView';
import GridView from '../../components/GridView';

const properties = [
  {
    id: '1',
    title: 'Luxury Apartment',
    price: '$1,500,000',
    coordinate: {
      latitude: 40.7580,
      longitude: -73.9855,
    },
    description: 'Beautiful 2-bedroom apartment with a view.',
  },
  {
    id: '2',
    title: 'Cozy Townhouse',
    price: '$750,000',
    coordinate: {
      latitude: 40.7100,
      longitude: -74.0080,
    },
    description: 'Charming townhouse with a backyard garden.',
  },
  // ... more properties
];

type ViewType = 'map' | 'grid';

export default function IndexPage() {
  const [view, setView] = useState<ViewType>('map');

  return (
    <View style={styles.container}>
      <HomeHeader view={view} setView={setView} />
      {view === 'map' ? <MapComponent properties={properties} /> : <GridView />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});