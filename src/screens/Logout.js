// Logout.js
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function Logout() {
  const navigation = useNavigation();

  const handleLogout = () => {
    // Navigate to login screen and reset navigation history
    navigation.reset({
      index: 0,
      routes: [{ name: 'LoginScreen' }],
    });

    Alert.alert('Logged Out', 'You have been logged out successfully.');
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
