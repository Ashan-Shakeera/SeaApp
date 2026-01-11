import 'react-native-gesture-handler';  // Important: Needs to be first
import 'react-native-reanimated';        // Must be the first import as well
import React from 'react';
import AppNavigator from './navigation/AppNavigator';

export default function App() {
  return <AppNavigator />;
}
