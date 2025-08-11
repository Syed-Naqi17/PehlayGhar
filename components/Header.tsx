import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Platform } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

type ViewType = 'map' | 'grid';

interface HomeHeaderProps {
  view: ViewType;
  setView: React.Dispatch<React.SetStateAction<ViewType>>;
}

export default function HomeHeader({ view, setView }: HomeHeaderProps) {
  const isMapView = view === 'map';

  return (
    <View
      style={[
        headerStyles.container,
        isMapView && headerStyles.mapContainer,
      ]}
    >
      <View style={headerStyles.row}>
        <TouchableOpacity
          style={[
            headerStyles.menuBtn,
            isMapView && headerStyles.mapViewButton,
          ]}
        >
          <Ionicons name="menu" size={24} color={isMapView ? '#000' : '#fff'} />
        </TouchableOpacity>

        {isMapView && (
          <TouchableOpacity
            // The spacing is now handled by menuBtn's marginRight
            style={headerStyles.mapViewButton}
          >
            <Ionicons name="search" size={22} color="#000" />
          </TouchableOpacity>
        )}

        {!isMapView && (
          <View style={headerStyles.logoRow}>
            <Ionicons name="home" size={32} color="#fff" style={{ marginRight: 8 }} />
            <View>
              <Text style={headerStyles.title}>Pahlay Ghar</Text>
              <Text style={headerStyles.subtitle}>Informed Decision Making</Text>
            </View>
          </View>
        )}

        <View style={headerStyles.flex} />

        <View style={headerStyles.togglePill}>
          <TouchableOpacity
            style={[headerStyles.toggleBtn, view === 'grid' && headerStyles.toggleBtnActive]}
            onPress={() => setView('grid')}
            activeOpacity={0.8}
          >
            <Ionicons name="grid" size={22} color={view === 'grid' ? '#fff' : '#222'} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[headerStyles.toggleBtn, view === 'map' && headerStyles.toggleBtnActive]}
            onPress={() => setView('map')}
            activeOpacity={0.8}
          >
            <Ionicons name="map" size={22} color={view === 'map' ? '#fff' : '#222'} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const headerStyles = StyleSheet.create({
  container: {
    backgroundColor: '#EF4444',
    paddingTop: Platform.OS === 'ios' ? 56 : 42,
    paddingBottom: 24,
    paddingHorizontal: 18,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  mapContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    backgroundColor: 'transparent',
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuBtn: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 20,
    padding: 8,
    // Add consistent margin to the right of the menu button
    marginRight: 10,
  },
  mapViewButton: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    // Removed marginLeft as spacing is now handled by menuBtn
  },
  title: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 2,
  },
  subtitle: {
    color: '#fff',
    fontSize: 12,
    opacity: 0.85,
  },
  flex: { flex: 1 },
  togglePill: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    // Corrected borderRadius to make a perfect pill shape
    borderRadius: 22,
    padding: 4,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  toggleBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  toggleBtnActive: {
    backgroundColor: '#222',
  },
});