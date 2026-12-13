
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView
} from 'react-native';

export default function AddDecoder({ navigation }) {
  const [name, setName] = useState('');
  const [ip, setIp] = useState('');
  const [port, setPort] = useState('80');
  const [username, setUsername] = useState('root');
  const [password, setPassword] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Dodaj dekoder</Text>
      <Text style={styles.subtitle}>
        Skonfiguruj połączenie z OpenATV
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nazwa dekodera"
        placeholderTextColor="#8994a8"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Adres IP, np. 192.168.1.100"
        placeholderTextColor="#8994a8"
        value={ip}
        onChangeText={setIp}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Port"
        placeholderTextColor="#8994a8"
        value={port}
        onChangeText={setPort}
        keyboardType="number-pad"
      />

      <TextInput
        style={styles.input}
        placeholder="Login"
        placeholderTextColor="#8994a8"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Hasło"
        placeholderTextColor="#8994a8"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation?.goBack()}
      >
        <Text style={styles.buttonText}>Zapisz dekoder</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101522',
    padding: 22
  },
  title: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 35
  },
  subtitle: {
    color: '#8994a8',
    marginTop: 8,
    marginBottom: 30
  },
  input: {
    backgroundColor: '#1d2739',
    color: '#ffffff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 14
  },
  button: {
    backgroundColor: '#3478f6',
    padding: 18,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 15
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16
  }
});
