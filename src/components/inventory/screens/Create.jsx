import {
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import React, { useState } from 'react';

const Create = ({ stockData, setStockData }) => {
  const [name, setName] = useState();
  const [quantity, setQuantity] = useState();
  const [unit, setUnit] = useState();
  const [price, setPrice] = useState();

  const [editMode, setEditMode] = useState();

  const handleSubmit = () => {
    const newItem = {
      id: stockData.length + 1,
      name,
      quantity,
      unit,
      price,
    };
    setStockData([...stockData, newItem]);
    setName('');
    setQuantity('');
    setUnit('');
    setPrice('');
  };

  const handleEdit = (item) => {

    setName(item.name);
    setQuantity(String(item.quantity));
    setUnit(item.unit);
     setPrice(String(item.price));  
    setEditMode(item.id);
  };

  const handleDelete = id => {
    setStockData(stockData.filter(item => item.id !== id));
     setEditMode("")
  };

const handleEditSubmit = () => {
  setStockData(
    stockData.map(item =>
      item.id === editMode
        ? { ...item, name, quantity, unit, price }
        : item
    )
  );
  setEditMode(null);
  setName('');
  setQuantity('');
  setUnit('');
  setPrice('');
};
  return (
    <View style={{ flex: 1 }}>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Enter name"
          value={name}
          onChangeText={e => setName(e)}
        />
        <TextInput
          style={styles.input}
          placeholder="Enter quantity"
          value={quantity}
          onChangeText={e => setQuantity(e)}
        />
        <TextInput
          style={styles.input}
          placeholder="Enter unit"
          value={unit}
          onChangeText={e => setUnit(e)}
        />
        <TextInput
          style={styles.input}
          placeholder="Enter price"
          value={price}
          onChangeText={e => setPrice(e)}
        />
        <Button style={styles.submit} onPress={editMode ? handleEditSubmit : handleSubmit} title={ editMode ? "Edit":"Submit"} />
      </View>

      <View style={[styles.row, styles.header]}>
        <Text style={[styles.headerText]}>Item</Text>
        <Text style={[styles.headerText]}>Qty</Text>
        <Text style={[styles.headerText]}>Unit</Text>
        <Text style={[styles.headerText]}>Price</Text>
        <Text style={[styles.headerText]}>Action</Text>
      </View>

      <FlatList
        data={stockData}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.cell}>{item.name}</Text>
            <Text style={styles.cell}>{item.quantity}</Text>
            <Text style={styles.cell}>{item.unit}</Text>
            <Text style={styles.cell}>{item.price}</Text>
            <View>
              <Text style={styles.cell} onPress={() => handleEdit(item)}>
                Edit
              </Text>
              <Text style={styles.cell} onPress={() => handleDelete(item.id)}>
                Delete
              </Text>
            </View>
          </View>
        )}
      />
    </View>
  );
};

export default Create;

const styles = StyleSheet.create({
  inputContainer: {
    paddingTop: '10',
    gap: '10',
  },
  input: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 50,
    borderColor: '#84ecd0ff',
    borderWidth: 2,
    backgroundColor: '#f6eeeeff',
  },

  submit: {
    borderRadius: 50,
    padding: 10,
    backgroundColor: '#84ecd0ff',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },
  header: {
    backgroundColor: '#d2f5ed',
  },
  cell: {
    flex: 1, // Each column gets equal space
    textAlign: 'start',
  },
  headerText: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#333',
  },
});
