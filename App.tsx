import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { UserRoleProvider } from './src/context/UserRoleContext';

export default function App() {
  return (
    <SafeAreaProvider>
      <UserRoleProvider>
        <StatusBar style="light" />
        <AppNavigator />
      </UserRoleProvider>
    </SafeAreaProvider>
  );
}
