/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar, StyleSheet, Text, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import HomeScreen from './src/screens/HomeScreen'
import Settings from './src/screens/Settings'
import Dashboard from './src/screens/Dashboard'

const DRAWER = createDrawerNavigator();
function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <NavigationContainer>
        <DRAWER.Navigator initialRouteName='HomeScreen'>
          <DRAWER.Screen name="HomeScreen" component={HomeScreen}/>
          <DRAWER.Screen name="Settings" component={Settings}/>
          <DRAWER.Screen name="Dashboard" component={Dashboard}/>
        </DRAWER.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
