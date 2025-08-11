import Ionicons from '@expo/vector-icons/Ionicons';
import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function SearchScreen() {

  const [search, setSearch] = useState('');
  const [value, setValue] = useState('');
  const [value2, setValue2] = useState('');

  const updateSearch = () => {
    setSearch('');
  }

  const handleChange = (text: string) => {
    // Optional: Filter out non-numeric characters
    const numericText = text.replace(/[^0-9]/g, '');
    setValue(numericText);
  };

  const handleChange2 = (text: string) => {
    const numericText2 = text.replace(/[^0-9]/g, '');
    setValue2(numericText2);
  }

  return (
    <SafeAreaProvider style={styles.container}>
      <View style={styles.text}>
        <View style={styles.searchContainer}>
          <Image style={styles.leftIcon} source={require('../../assets/images/left-arrow.png')} />
          <View style={styles.styledSearchBar}>
            <Ionicons name="filter" size={20} color="#000" style={styles.filterIcon} />
            <TextInput
              style={styles.input}
              placeholder="Search Office"
              placeholderTextColor="#888"
              onChange={updateSearch}
            />
            <TouchableOpacity style={styles.searchButton}>
              <Ionicons name="search" size={20} color="#fff" />
            </TouchableOpacity>

          </View>
        </View>
        <View>
          <Text style={styles.h2}>All Cities</Text>
          <View style={styles.citiesContainer}>
            <View>
              <Text style={styles.cityName}>Lahore</Text>
              <Text style={styles.cityName}>Islamabad</Text>
              <Text style={styles.cityName}>Quetta</Text>
              <Text style={styles.cityName}>Faislabad</Text>
            </View>
            <View>
              <Text style={styles.cityName}>Karachi</Text>
              <Text style={styles.cityName}>Multan</Text>
              <Text style={styles.cityName}>Peshawar</Text>
              <Text style={styles.cityName}>Sialkot</Text>
            </View>
          </View>
        </View>

        <View>
          <Text style={styles.h2}>Area</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}
            style={styles.houseArea}>
            <Text style={styles.marla}>5 Marla</Text>
            <Text style={styles.marla}>10 Marla</Text>
            <Text style={styles.marla}>15 Marla</Text>
            <Text style={styles.marla}>1 Kanal</Text>
            <Text style={styles.marla}>2 Kanal</Text>
          </ScrollView>
        </View>

        <View style={styles.range}>
          <TextInput
            value={value}
            onChangeText={handleChange}
            keyboardType="numeric"
            placeholder="0"
            style={styles.secoundInput}
            maxLength={10} // Optional: limit input length
          />
          <Text style={styles.rangeText}>To</Text>
          <TextInput
            value={value2}
            onChangeText={handleChange2}
            keyboardType="numeric"
            placeholder="Any"
            style={styles.secoundInput}
            maxLength={10} // Optional: limit input length
          />


        </View>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F0F0',
  },
  text: {
    fontSize: 24,
    color: 'black',
    fontWeight: 'bold',
    marginTop: 40,
  },
  searchBar: {
    color: 'black',
    fontSize: 24,
  },
  leftIcon: {
    height: 10,
    width: 10,
    padding: 10,
    margin: 15,
  },
  searchContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignContent: 'center',
  },
  filterIcon: {
    marginRight: 15,
    marginLeft: 15,
    marginTop: 15,
  },
  input: {
    flex: 1,
    height: 40,
    fontSize: 16,
    marginTop: 6,
  },
  searchButton: {
    backgroundColor: '#f44336',
    borderRadius: 20,
    padding: 10,
    height: 40,
    marginTop: 5,
    marginRight: 5,
  },
  styledSearchBar: {
    flexDirection: 'row',
    width: 320,
    backgroundColor: 'white',
    borderRadius: 25,
  },
  h2: {
    fontSize: 24,
    fontWeight: 'bold',
    paddingLeft: 25,
    paddingTop: 15,
    paddingBottom: 10,
  },
  citiesContainer: {
    marginLeft: 15,
    marginRight: 15,
    paddingLeft: 30,
    paddingTop: 8,
    paddingBottom: 8,
    backgroundColor: 'white',
    borderRadius: 10,
    flexDirection: 'row',
    gap: 100,
    width: 360,
  },
  cityName: {
    fontSize: 20,
    fontWeight: 600,
    color: '#6B6B6B',
    lineHeight: 30,

  },
  marla: {
    height: 33,
    width: 83,
    backgroundColor: 'white',
    borderRadius: 20,
    marginLeft: 15,
    textAlign: 'center',
    paddingTop: 5,
  },
  houseArea: {
    flexDirection: 'row',
    marginRight: 15,
  },
  range: {
    width: 360,
    height: 75,
    backgroundColor: 'white',
    margin: 'auto',
    borderRadius: 10,
    marginTop: 15,
    alignItems: 'center',
    justifyContent: 'space-around',
    flexDirection: 'row',
  },
  rangeText: {
    fontWeight: 'bold',
    fontSize: 15,
  },
  secoundInput: {
    width: 130,
    height: 37,
    backgroundColor: '#F0F0F0',
    borderRadius: 10,
    paddingLeft: 20,
  },
}); 