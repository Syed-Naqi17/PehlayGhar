import React from 'react';
import { StyleSheet, Image, TouchableOpacity, Linking, Alert } from 'react-native';

const CallButton = ({ phoneNumber, image }) => {
  const handlePress = async () => {
    const url = `tel:${phoneNumber}`;
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert('Error', 'Phone calls are not supported on this device.');
      }
    } catch (error) {
      console.error('Failed to open phone dialer:', error);
      Alert.alert('Error', 'Could not open phone dialer.');
    }
  };

  return (
    <TouchableOpacity onPress={handlePress} style={styles.callbtn}>
      <Image source={image} />
    </TouchableOpacity>
  );
};

export default CallButton;

const styles = StyleSheet.create({
  callbtn: {
    width: 45,
    height: 45,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 2.5,
    borderColor: '#e6e6e6',
  },
});