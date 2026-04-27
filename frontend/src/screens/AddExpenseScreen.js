import React, { useState } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';
import API from '../services/api';

export default function AddExpense({ navigation }) {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');

  const handleAdd = async () => {
    try {
      await API.post('/expenses', {
        amount: Number(amount),
        category,
        date: new Date()
      });

      Alert.alert('Success', 'Expense Added');
      navigation.goBack();
    } catch {
      Alert.alert('Error', 'Failed to add');
    }
  };

  return (
    <View>
      <TextInput placeholder="Amount" onChangeText={setAmount} />
      <TextInput placeholder="Category" onChangeText={setCategory} />
      <Button title="Add Expense" onPress={handleAdd} />
    </View>
  );
}