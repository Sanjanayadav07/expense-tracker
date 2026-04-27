import React, { useState } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';
import API from '../services/api';

export default function Register({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async () => {
    try {
      await API.post('/auth/register', { name, email, password });
      Alert.alert('Success', 'Registered Successfully');
      navigation.navigate('Login');
    } catch {
      Alert.alert('Error', 'Registration Failed');
    }
  };

  return (
    <View>
      <TextInput placeholder="Name" onChangeText={setName} />
      <TextInput placeholder="Email" onChangeText={setEmail} />
      <TextInput placeholder="Password" secureTextEntry onChangeText={setPassword} />
      <Button title="Register" onPress={handleRegister} />
    </View>
  );
}