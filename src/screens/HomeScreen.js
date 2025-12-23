import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import {
  useNavigation,
} from '@react-navigation/native';
import { Button } from '@react-navigation/elements';
const navigation = useNavigation();

export default function HomeScreen () {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Home Screen</Text>
      <Button >
        Go to Details
      </Button>
    </View>
  )
}
const styles = StyleSheet.create({})