import { StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React from 'react';
import Home from './src/components/5routing/Home';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Profile from './src/components/5routing/Profile';
import Search from './src/components/5routing/Search';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const StackNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: {
          backgroundColor: 'blue',
        },
      }}
    >
      <Stack.Screen
        name="Home"
        component={Home}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Profile"
        component={Profile}
        options={{ title: 'Profile Screen' }}
      />
      <Stack.Screen
        name="Search"
        component={Search}
        options={{ headerStyle: { backgroundColor: 'green' } }}
      />
    </Stack.Navigator>
  );
};

const TabNavigator = () => {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: {
          backgroundColor: 'blue',
        },
        tabBarActiveTintColor: 'green',
        tabBarLabelStyle: {
          fontSize: 12,
        },
        tabBarStyle: {
          height: 80,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          headerShown: false,
          tabBarIcon: ({color}) => <Icon name="home" size={30} color={color}/>,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{
          title: 'Profile Screen',
          tabBarIcon: ({color}) => (
            <Feather
              name="user"
              size={25}
              color={color}
             
            />
          ),
        }}
      />
      <Tab.Screen
        name="Search"
        component={Search}
         options={{
          headerShown: false,
          tabBarIcon: ({color}) => <FontAwesome name="search" size={20} color={color}/>,
        }}
      />
    </Tab.Navigator>
  );
};

const App = () => {
  return (
    <>
      <NavigationContainer>
        {/* <StackNavigator /> */}
        <TabNavigator />
      </NavigationContainer>
    </>
  );
};

export default App;

const styles = StyleSheet.create({});
