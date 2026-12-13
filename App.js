
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity
} from 'react-native';

import AddDecoder from './src/screens/AddDecoder';

const Stack = createNativeStackNavigator();

function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>ZgemmaControl</Text>
      <Text style={styles.subtitle}>
        Twoje dekodery w jednym miejscu
      </Text>

      <Text style={styles.title}>Moje dekodery</Text>

      <View style={styles.device}>
        <View>
          <Text style={styles.deviceName}>Mój Zgemma</Text>
          <Text style={styles.info}>OpenATV • LAN / WiFi</Text>
        </View>
        <Text style={styles.offline}>NIEPOŁĄCZONY</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('AddDecoder')}
      >
        <Text style={styles.buttonText}>+ Dodaj dekoder</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#101522' },
          headerTintColor: '#ffffff',
          contentStyle: { backgroundColor: '#101522' }
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="AddDecoder"
          component={AddDecoder}
          options={{ title: 'Dodaj dekoder' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101522',
    padding: 22,
    paddingTop: 65
  },
  logo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#ffffff'
  },
  subtitle: {
    color: '#8994a8',
    marginTop: 8,
    marginBottom: 45
  },
  title: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20
  },
  device: {
    backgroundColor: '#1d2739',
    padding: 20,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  deviceName: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold'
  },
  info: {
    color: '#8994a8',
    marginTop: 7
  },
  offline: {
    color: '#ff7777',
    fontSize: 10,
    fontWeight: 'bold'
  },
  button: {
    backgroundColor: '#3478f6',
    padding: 18,
    borderRadius: 14,
    marginTop: 20,
    alignItems: 'center'
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold'
  }
});
