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
  ScrollView,
} from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';


const App = () => {
    const theme=useColorScheme()
    const isDarkMode=theme==='dark';
    const backgroundColor=isDarkMode? "black":"white";
    const textColor=isDarkMode? "white":"black";

  
  return (
  <ScrollView contentContainerStyle={{gap:20,padding:15,marginBlockStart:15,}}
  
  horizontal

  >
       <View style ={styles.box1}/>
       <View style ={styles.box2}/>
       <View style ={styles.box3}/>
   
   
        <View style ={styles.box1}/>
       <View style ={styles.box2}/>
       <View style ={styles.box3}/>
   
   
        <View style ={styles.box1}/>
       <View style ={styles.box2}/>
       <View style ={styles.box3}/>
   
   
        <View style ={styles.box1}/>
       <View style ={styles.box2}/>
       <View style ={styles.box3}/>
   
   
        <View style ={styles.box1}/>
       <View style ={styles.box2}/>
       <View style ={styles.box3}/>
   
   
        <View style ={styles.box1}/>
       <View style ={styles.box2}/>
       <View style ={styles.box3}/>
   
   
        <View style ={styles.box1}/>
       <View style ={styles.box2}/>
       <View style ={styles.box3}/>
   
   
        <View style ={styles.box1}/>
       <View style ={styles.box2}/>
       <View style ={styles.box3}/>
   
   
   
    </ScrollView>
 
  );
};

export default App;


const styles = StyleSheet.create({
    container:{
        flex:1,
        flexDirection:"row",
        justifyContent:"center",
        alignItems:"center",
        backgroundColor:"black"
    },
    box1:{
       height:90,
       width:90,
       backgroundColor:"red",
       borderRadius:50,
    },  
      box2:{
       height:90,
       width:90,
       backgroundColor:"green",
       borderRadius:50,
    } ,
       box3:{
       height:90,
       width:90,
       backgroundColor:"blue",
       borderRadius:50,
    }
 
});
