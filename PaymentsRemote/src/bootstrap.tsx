import React from 'react';
import { SafeAreaView, Text } from 'react-native';

export default function PaymentsScreen() {
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: '#1b1b1b',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Text
        style={{
          color: 'white',
          fontSize: 32,
        }}
      >
        Payments Remote Loaded
      </Text>
    </SafeAreaView>
  );
}