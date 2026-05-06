import React from 'react';
import { View, Text } from 'react-native';

export default function PaymentsRemote() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#1b1b1b',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text style={{ color: 'white', fontSize: 28 }}>
        Payments Remote Loaded via Module Federation
      </Text>
    </View>
  );
}