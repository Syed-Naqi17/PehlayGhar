import React from 'react';
import { View, Text, StyleSheet , Image } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Feather from '@expo/vector-icons/Feather';

export default function FavouritesScreen() {
  return (
    <SafeAreaProvider style={styles.container}>
      <View style={styles.navbar}>
        <Feather name="align-left" size={24} color="black" style={{fontWeight: 'bold'}} />
        <Text style={styles.text}>Favourites</Text>
      </View>
      <View style={styles.main}>
        <Image source={require('../../assets/images/favourite.png')} />
        <Text style={styles.text1}>No Favourite Properties Yet !!</Text>
        <Text style={styles.text2}>Save properties you love and find them{'\n'} later easily</Text>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  text: {
    fontSize: 24,
    color:'black',
    fontWeight: 'bold',
    alignContent: 'center',
    marginLeft: 115,
    position: 'absolute',
    bottom: 14,
    left: 40,
  },
  navbar: {
    flexDirection: 'row',
    paddingTop: 50,
    paddingLeft: 10,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    borderColor: '#F0F0F0',
    borderWidth: 1.5,
    backgroundColor: 'white',
    paddingBottom: 20,
  },
  main:{
    flex: 0.85,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text1: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  text2: {
    fontSize: 18,
    textAlign: 'center',
  },
}); 