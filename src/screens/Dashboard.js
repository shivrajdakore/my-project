import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View, Image, FlatList, ActivityIndicator } from "react-native";
import { MaterialIcons } from '@react-native-vector-icons/material-icons';

export default function Dashboard() {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        const response = await fetch("http://10.0.2.2:3000/users");
        const data = await response.json();
        setProfiles(data);
      } catch (error) {
        console.error("Failed to fetch profiles:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProfiles();
  }, []);

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  if (!profiles.length) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Dashboard</Text>
        <Text>No profiles found.</Text>
      </View>
    );
  }

  const renderItem = ({ item }) => (
    <View style={styles.row}>
      {item.photo?(
        <Image
          source={item.photo ? { uri: item.photo } :""}
          style={styles.photo}
        />
      ):(
      <MaterialIcons name="house" color="#ff0000" size={20} />
      )}
      <View style={styles.info}>
        <Text style={styles.username}>{item.username}</Text>
        <Text style={styles.email}>{item.email}</Text>
        <Text style={styles.mobile}>{item.mobile}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <FlatList
        data={profiles}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  loaderContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  listContainer: { paddingBottom: 20 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 8,
    backgroundColor: "#f9f9f9",
  },
  photo: { width: 50, height: 50, borderRadius: 25, marginRight: 15 },
  info: { flex: 1 },
  username: { fontWeight: "bold", fontSize: 16 },
  email: { fontSize: 14, color: "#555" },
  mobile: { fontSize: 14, color: "#555" },
});
