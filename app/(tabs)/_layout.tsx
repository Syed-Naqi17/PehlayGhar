import { Tabs } from 'expo-router';
import React from 'react';
import { View, TouchableOpacity, StyleSheet, Text, SafeAreaView, Platform } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useColorScheme } from '@/hooks/useColorScheme';

import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';

const TAB_ICONS: Record<string, { focused: keyof typeof Ionicons.glyphMap; unfocused: keyof typeof Ionicons.glyphMap; label: string }> = {
  index: { focused: 'home', unfocused: 'home-outline', label: 'Home' },
  search: { focused: 'search', unfocused: 'search-outline', label: 'Search' },
  add: { focused: 'add', unfocused: 'add', label: '' },
  favourites: { focused: 'heart', unfocused: 'heart-outline', label: 'Favourites' },
  profile: { focused: 'person', unfocused: 'person-outline', label: 'Profile' },
};

function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  return (
    <SafeAreaView style={styles.tabBar}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;
        const iconInfo = TAB_ICONS[route.name] || { focused: 'ellipse', unfocused: 'ellipse-outline', label: route.name };
        const iconName = isFocused ? iconInfo.focused : iconInfo.unfocused;
        // Render the floating add button in the center
        if (route.name === 'add') {
          return (
            <View key={route.key} style={styles.fabContainer} pointerEvents="box-none">
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityState={isFocused ? { selected: true } : {}}
                onPress={() => navigation.navigate(route.name)}
                activeOpacity={0.8}
                style={styles.fab}
              >
                <Ionicons name={iconName} size={28} color="#fff" />
              </TouchableOpacity>
            </View>
          );
        }
        // Render normal tabs
        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            onPress={() => navigation.navigate(route.name)}
            style={styles.tab}
            activeOpacity={0.7}
          >
            <Ionicons name={iconName} size={28} color={isFocused ? '#EF4444' : '#6B7280'} />
            {iconInfo.label ? (
              <Text style={{ color: isFocused ? '#EF4444' : '#6B7280', fontSize: 14, marginTop: 2 }}>{iconInfo.label}</Text>
            ) : null}
          </TouchableOpacity>
        );
      })}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 0,
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    //height: 64,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: 64,
  },
  fabContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    //top: Platform.OS === 'ios' ? -24 : -18,
    zIndex: 10,
  },
  fab: {
    width: 48,
    height: 48,
    borderRadius: 32,
    backgroundColor: '#EF4444',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
});

export default function TabLayout() {
  return (
    <Tabs
      tabBar={props => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="search" options={{ title: 'Search' }} />
      <Tabs.Screen name="add" options={{ title: '' }} />
      <Tabs.Screen name="favourites" options={{ title: 'Favourites' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  );
}
