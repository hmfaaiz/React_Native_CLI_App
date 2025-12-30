import React from 'react';
import { View, Text, Button } from 'react-native';

const Home = ({navigation}) => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Home</Text>
    <Button title="Profile" onPress={()=> navigation.navigate("Profile")}/>
    </View>
  );
};

export default Home;
