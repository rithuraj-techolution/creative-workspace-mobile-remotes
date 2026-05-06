import React from 'react';
import { SafeAreaView, Text } from 'react-native';

export default function App() {
  return (
    <SafeAreaView
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#111',
      }}
    >
      <Text
        style={{
          color: 'white',
          fontSize: 28,
        }}
      >
        Payments Remote
      </Text>
    </SafeAreaView>
  );
}