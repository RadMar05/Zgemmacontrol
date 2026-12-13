
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar
} from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.logo}>ZgemmaControl</Text>
        <Text style={styles.subtitle}>Twoje dekodery w jednym miejscu</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.title}>Moje dekodery</Text>

        <View style={styles.device}>
          <View>
            <Text style={styles.deviceName}>Mój Zgemma</Text>
            <Text style={styles.deviceInfo}>OpenATV • LAN / WiFi</Text>
          </View>
          <Text style={styles.offline}>NIEPOŁĄCZONY</Text>
        </View>

        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addText}>+ Dodaj dekoder</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>ZgemmaControl • Wersja 1.0</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101522',
    padding: 22
  },
  header: {
    marginTop: 35,
    marginBottom: 45
  },
  logo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#ffffff'
  },
  subtitle: {
    color: '#8994a8',
    marginTop: 8,
    fontSize: 14
  },
  section: {
    flex: 1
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
  deviceInfo: {
    color: '#8994a8',
    marginTop: 7
  },
  offline: {
    color: '#ff7777',
    fontSize: 10,
    fontWeight: 'bold'
  },
  addButton: {
    backgroundColor: '#3478f6',
    padding: 18,
    borderRadius: 14,
    marginTop: 20,
    alignItems: 'center'
  },
  addText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold'
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 15
  },
  footerText: {
    color: '#667085',
    fontSize: 12
  }
});
