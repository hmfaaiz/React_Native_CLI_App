import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Home from './src/components/inventory/screens/Home';

const App = () => {
  return (
    <SafeAreaView style={{backgroundColor:"#939393ff"}}>
      <View>
        <Home/>
      </View>
    </SafeAreaView>
  );
};

export default App;

const styles = StyleSheet.create({});
