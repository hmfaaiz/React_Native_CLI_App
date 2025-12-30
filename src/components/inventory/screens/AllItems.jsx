import { FlatList, StyleSheet, Text, View } from 'react-native';
import React from 'react';

const AllItems = ({stockData}) => {
  return (
    <View style={{ flex: 1 }}>
        {/* Table Header */}
      <View style={[styles.row, styles.header]}>
        <Text style={[styles.cell, styles.headerText]}>SNo.</Text>
        <Text style={[styles.cell, styles.headerText]}>Item</Text>
        <Text style={[styles.cell, styles.headerText]}>Qty</Text>
        <Text style={[styles.cell, styles.headerText]}>Unit</Text>
        <Text style={[styles.cell, styles.headerText]}>Price</Text>
      </View>

      <FlatList
        data={stockData}
        keyExtractor={item => item.id}
       renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.cell}>{item.id}</Text>
            <Text style={styles.cell}>{item.name}</Text>
            <Text style={styles.cell}>{item.quantity}</Text>
            <Text style={styles.cell}>{item.unit}</Text>
            <Text style={styles.cell}>{item.price}</Text>
          </View>
        )}

        // showsVerticalScrollIndicator={true}
      />
    </View>
  );
};

export default AllItems;

const styles = StyleSheet.create({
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
    textAlign: 'center',
  },
  headerText: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#333',
  },
});
