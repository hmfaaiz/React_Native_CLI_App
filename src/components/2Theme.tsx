import {
  StyleSheet,
  Text,
  View,
  Image,
  Button,
  TouchableOpacity,
  Alert,
  Pressable,
  useColorScheme,
} from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

const App = () => {
    const theme=useColorScheme()
    const isDarkMode=theme==='dark';
    const backgroundColor=isDarkMode? "black":"white";
    const textColor=isDarkMode? "white":"black";

  
  return (
    <View style={[styles.container,{backgroundColor:backgroundColor}]}>
        <Text style={[styles.text,[{color:textColor}]]}>App Theme</Text>
    </View>
 
  );
};

export default App;


const styles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:"center",
        alignItems:"center",
        backgroundColor:"black"
    },
    text:{
        fontSize:20,fontWeight:"bold",
    }
 
});
