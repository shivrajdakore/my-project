// Logout.js
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

export default function Logout() {
  const navigation = useNavigation();

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('profile');
      navigation.navigate('LoginScreen'); // back to LoginScreen
      Alert.alert('Logged Out', 'You have been logged out successfully.');
    } catch (error) {
      Alert.alert('Error', 'Failed to log out.');
      console.error(error);
    }
  };

  return (
    <TouchableOpacity style={styles.button} onPress={handleLogout}>
      <Text style={styles.text}>Logout</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#FF3B30',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    margin: 20,
  },
  text: { color: '#fff', fontWeight: 'bold' },
});
