import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Template = ({ name, children }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>{name}</Text>
      </View>
      <View style={styles.content}>
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E7E7E7', // Color de fondo general
  },
  header: {
    width: 393,
    height: 60,
    paddingRight: 16,
    paddingLeft:16, 
    gap:16,
    backgroundColor: '#FFE600',
    justifyContent: 'center'
  },
  headerText: {
    width:175,
    height: 18,
    fontSize: 24,
    fontWeight: 300,
    color: '#000000E5',
    lineHeight: 18,

  },
  content: {
    backgroundColor: '#E7E7E7', // Fondo gris
    flex: 1
  },
});

export default Template; 
