import React from 'react';
import { StatusBar } from 'expo-status-bar';
import AppNavigator from './src/navigation/AppNavigator';
import { UserRoleProvider } from './src/context/UserRoleContext';

export default function App() {
  return (
    <UserRoleProvider>
      <StatusBar style="light" />
      <AppNavigator />
    </UserRoleProvider>
  );
}