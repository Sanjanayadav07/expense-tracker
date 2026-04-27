import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import API from '../services/api';

export default function Dashboard() {
  const [data, setData] = useState([]);

  const fetchSummary = async () => {
    const res = await API.get('/expenses/summary');
    setData(res.data);
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  return (
    <View>
      <Text>Category Summary</Text>

      {data.map((item, index) => (
        <Text key={index}>
          {item._id}: ₹{item.total}
        </Text>
      ))}
    </View>
  );
}