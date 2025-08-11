import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Feather from '@expo/vector-icons/Feather';
import AntDesign from '@expo/vector-icons/AntDesign';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function ProfileScreen() {
  return (
    <SafeAreaProvider style={styles.container}>
      <View style={styles.navbar}>
        <Text style={styles.text}>Profile</Text>
        <Feather name="align-left" size={24} color="black" style={{fontWeight: 'bold'}} />
      </View>
      <View style={styles.main}>
        <View style={styles.div}><Feather name="user" size={48} color="black" style={styles.user}/></View>
        <Text style={styles.mainText}>Sign In</Text>
        <Text style={styles.mainText2}>Sign in to save your favorite properties,{'\n'} track your listings, and personalize your{'\n'} experience.</Text>
        <TouchableOpacity style={styles.btn}>
          <Text style={styles.btnText}>Sign In</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.drawer}>
        <View style={styles.drawer1}>
          <Ionicons name="settings-sharp" size={24} color="#A1A1A1" />
          <Text style={styles.drawerText} >Settings</Text>
          <AntDesign name="right" size={24} color="#A1A1A1" style={styles.icon} />
        </View>
        <View style={styles.line}></View>
        <View style={styles.drawer1}>
          <AntDesign name="contacts" size={24} color="#A1A1A1" />
          <Text style={styles.drawerText} >Contact Us</Text>
          <AntDesign name="right" size={24} color="#A1A1A1" style={styles.icon1} />
        </View>
        <View style={styles.line}></View>
        <View style={styles.drawer1}>
          <MaterialCommunityIcons name="newspaper-variant" size={24} color="#A1A1A1" />
          <Text style={styles.drawerText} >Privacy And Terms</Text>
          <AntDesign name="right" size={24} color="#A1A1A1" style={styles.icon2} />
        </View>
      </View>
      <View style={styles.drawer2} >
        <Text style={styles.text3} >Beta Version 2.01.2</Text>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  main:{
    alignItems: 'center',
    marginTop: 15,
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
  user: {
    color: '#EF4444',
    position: 'absolute',
    top: 17,
    right: 19,
  },
  div:{
    marginTop: 10,
    borderRadius: 10,
    backgroundColor: '#ffe9ec',
    height: 85,
    width: 85,
    alignItems: 'center',
  },
  mainText: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  mainText2:{
    marginTop: 10,
    fontSize: 18,
    textAlign: 'center',
  },
  btn:{
    width: 360,
    height: 45,
    backgroundColor: '#EF4444',
    borderRadius: 20,
    marginTop: 10,
  },
  btnText: {
    textAlign: 'center',
    marginTop: 10,
    fontSize: 18,
    fontWeight: 'bold',
  },
  drawer: {
    width: 360,
    height: 205,
    borderWidth: 1.5,
    borderColor: '#E6E6E6',
    borderRadius: 10,
    marginTop: 20,
    marginLeft: 17,
  },
  drawer1: {
    flexDirection: 'row',
    paddingTop: 20,
    paddingLeft: 15,
    gap: 20,
  },
  drawerText: {
    fontSize: 17,
    color: '#A1A1A1',
  },
  icon: {
    marginLeft: 180,
  },
  icon1: {
    marginLeft: 165,
  },
  icon2: {
    marginLeft: 125,
  },
  line: {
    width: 335,
    backgroundColor: '#E6E6E6',
    height: 2,
    marginLeft: 10,
    marginTop: 20,
  },
  drawer2: {
    flex: 0.25,
    width: 360,
    height: 70,
    borderWidth: 1.5,
    borderColor: '#E6E6E6',
    borderRadius: 10,
    marginTop: 20,
    marginLeft: 17,
    justifyContent: "center",
  },
  text3: {
    alignItems: 'center',
    marginLeft: 15,
    fontSize: 17,
    fontWeight: 'bold',
    color: '#A1A1A1',
  },
}); 