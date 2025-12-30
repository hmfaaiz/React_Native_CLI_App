import { Pressable, StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import AllItems from './AllItems';
import LowStock from './LowStock';
import Create from './Create';
const Home = () => {
  const [view, setView] = useState(0);
  const [stockData, setStockData] = useState([
    { id: 1, name: 'Apple', quantity: 15, unit: 'kg', price: 250 },
    { id: 2, name: 'Banana', quantity:20, unit: 'dozen', price: 120 },
    { id: 3, name: 'Milk', quantity: 25, unit: 'liter', price: 180 },
    { id: 4, name: 'Bread', quantity: 10, unit: 'loaf', price: 90 },
    { id: 5, name: 'Eggs', quantity: 12, unit: 'dozen', price: 220 },
    { id: 6, name: 'Rice', quantity: 8, unit: 'kg', price: 340 },
    { id: 7, name: 'Sugar', quantity: 6, unit: 'kg', price: 190 },
    { id: 8, name: 'Flour', quantity: 14, unit: 'kg', price: 160 },
    { id: 9, name: 'Butter', quantity: 18, unit: 'gram', price: 450 },
    { id: 10, name: 'Salt', quantity: 19, unit: 'kg', price: 60 },


     { id: 11, name: 'Apple', quantity: 5, unit: 'kg', price: 250 },
    { id: 12, name: 'Banana', quantity: 2, unit: 'dozen', price: 120 },
    { id: 13, name: 'Milk', quantity: 11, unit: 'liter', price: 180 },
    { id: 14, name: 'Bread', quantity: 16, unit: 'loaf', price: 90 },
    { id: 15, name: 'Eggs', quantity: 23, unit: 'dozen', price: 220 },
    { id: 16, name: 'Rice', quantity: 30, unit: 'kg', price: 340 },
    { id: 17, name: 'Sugar', quantity: 4, unit: 'kg', price: 190 },
    { id: 18, name: 'Flour', quantity: 2, unit: 'kg', price: 160 },
    { id: 19, name: 'Butter', quantity: 24, unit: 'gram', price: 450 },
    { id: 20, name: 'Salt', quantity: 28, unit: 'kg', price: 60 }, 
    
    { id: 21, name: 'Apple', quantity: 12, unit: 'kg', price: 250 },
    { id: 22, name: 'Banana', quantity: 1, unit: 'dozen', price: 120 },
    { id: 23, name: 'Milk', quantity: 16, unit: 'liter', price: 180 },
    { id: 24, name: 'Bread', quantity: 22, unit: 'loaf', price: 90 },
    { id: 25, name: 'Eggs', quantity: 10, unit: 'dozen', price: 220 },
    { id: 26, name: 'Rice', quantity: 27, unit: 'kg', price: 340 },
    { id: 27, name: 'Sugar', quantity: 3, unit: 'kg', price: 190 },
    { id: 28, name: 'Flour', quantity: 26, unit: 'kg', price: 160 },
    { id: 29, name: 'Butter', quantity: 29, unit: 'gram', price: 450 },
    { id: 30, name: 'Salt', quantity: 1, unit: 'kg', price: 60 },
  ]);



  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home</Text>
      <View style={styles.buttonContainer}>
        <Pressable
          style={[
            styles.button,
            view === 0 && { backgroundColor: '#84ecd0ff' },
          ]}
          onPress={() => setView(0)}
        >
          <Text>All Items</Text>
        </Pressable>

        <Pressable
          style={[
            styles.button,
            view === 1 && { backgroundColor: '#84ecd0ff' },
          ]}
          onPress={() => setView(1)}
        >
          <Text>Low Stock</Text>
        </Pressable>
        <Pressable
          style={[
            styles.button,
            view === 2 && { backgroundColor: '#84ecd0ff' },
          ]}
          onPress={() => setView(2)}
        >
          <Text>Create</Text>
        </Pressable>
      </View>

      {view === 0 && <AllItems stockData={stockData} />}
      {view === 1 && <AllItems stockData={stockData.filter((item)=>item.quantity<10)}/>}
      {view === 2 && <Create stockData={stockData} setStockData={setStockData} />}
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    padding: '5%',
    backgroundColor: '#ebeaf2ff',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 24,
    color: '#4f4f4fff',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: '10',
    marginTop: 10,
  },
  button: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 50,
    borderColor: '#84ecd0ff',
    borderWidth: 2,
  },
});
