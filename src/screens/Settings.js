import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Logout from './Logout';

export default function Settings ({navigation }) {
  return (
    <View>
      <Text>Settings</Text>
       <Logout onLogout={() => {
        // Example: navigate back to Login or reset state
        navigation.navigate('LoginScreen');
      }} />
    </View>
  )
}



const styles = StyleSheet.create({})