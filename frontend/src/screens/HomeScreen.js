import React, { useEffect, useState } from 'react';
import { View, Text, Button, FlatList } from 'react-native';
import API from '../services/api';

export default function Home({ navigation }) {
  const [expenses, setExpenses] = useState([]);

  const fetchExpenses = async () => {
    const res = await API.get('/expenses');
    setExpenses(res.data);
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  return (
    <View>
      <Button title="Add Expense" onPress={() => navigation.navigate('AddExpense')} />
      <Button title="Dashboard" onPress={() => navigation.navigate('Dashboard')} />

      <FlatList
        data={expenses}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <Text>{item.category} - ₹{item.amount}</Text>
        )}
      />
    </View>
  );
}