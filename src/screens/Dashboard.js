import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Dashboard() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const storedProfile = await AsyncStorage.getItem('profile');
        if (storedProfile) {
          setProfile(JSON.parse(storedProfile));
        }
      } catch (error) {
        console.error('Failed to load profile:', error);
      }
    };
    loadProfile();
  }, []);

  if (!profile) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Dashboard</Text>
        <Text>No profile data found.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>

      <View style={styles.table}>
        <View style={styles.row}>
          <Text style={styles.cellLabel}>Username:</Text>
          <Text style={styles.cellValue}>{profile.username}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.cellLabel}>Email:</Text>
          <Text style={styles.cellValue}>{profile.email}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.cellLabel}>Mobile:</Text>
          <Text style={styles.cellValue}>{profile.mobile}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.cellLabel}>Password:</Text>
          <Text style={styles.cellValue}>{profile.password}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.cellLabel}>Photo:</Text>
          {profile.photo ? (
            <Image source={{ uri: profile.photo }} style={styles.photo} />
          ) : (
            <Text style={styles.cellValue}>No photo</Text>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  table: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8 },
  row: {
    flexDirection: 'row',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    alignItems: 'center',
  },
  cellLabel: { flex: 1, fontWeight: 'bold' },
  cellValue: { flex: 2 },
  photo: { width: 60, height: 60, borderRadius: 30 },
});
