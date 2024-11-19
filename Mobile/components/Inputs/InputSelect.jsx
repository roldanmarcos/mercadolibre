// import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Image } from 'react-native';
import ChevronDown from '../../assets/icons/chevronDownIcon.svg';

// const InputSelectUnits = ({ quantity, onChange }) => {
//   const [showOptions, setShowOptions] = useState(false);
//   const [selectedQuantity, setSelectedQuantity] = useState(quantity || 1);

//   const quantities = Array.from({ length: quantity }, (_, i) => i + 1);

//   const handleOptionClick = (quantity) => {
//     setSelectedQuantity(quantity);
//     onChange(quantity);
//     // setShowOptions(false);
//   };

//   const toggleDropdown = () => {
//     setShowOptions(!showOptions);
//   };

const InputSelectUnits = () => {
    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.buttonContainer}> {/* onPress={toggleDropdown}> */}
                {/* <Text style={styles.text}>{selectedQuantity} unit</Text> */}
                <Text style={styles.text}>1 unit</Text>
                <View style={styles.chevronDown}>
                    <ChevronDown />
                </View>
            </TouchableOpacity>
            {/* {showOptions && ( 
                <FlatList
                    data={quantities}
                    keyExtractor={(item) => item.toString()}
                    style={styles.optionsList}
                    nestedScrollEnabled 
                    renderItem={({ item }) => (
                    <TouchableOpacity onPress={() => handleOptionClick(item)} style={styles.dropdownItem}>
                        <Text style={styles.optionText}>{item}</Text>
                    </TouchableOpacity>
                    )}
                />
            )} */}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'relative',
    },
    buttonContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        cursor: 'pointer',
    },
    text: {
        fontSize: 14,
        // fontWeight: '500',
        color: '#000000',
        textAlign: 'left',
        marginRight: 4,
    },
    chevronDown: {
        marginTop: 2,
        width: 12,
        height: 7,
        marginLeft: 4,
    },
//   optionsList: {
//     position: 'absolute',
//     top: 30, // Ajusta según el diseño
//     left: 0,
//     width: '100%',
//     backgroundColor: '#FFFFFF',
//     maxHeight: 200,
//     borderWidth: 1,
//     borderColor: '#CCC',
//     borderRadius: 4,
//     zIndex: 10,
//   },
//   dropdownItem: {
//     padding: 10,
//     borderBottomWidth: 1,
//     borderBottomColor: '#F1F1F1',
//   },
//   optionText: {
//     textAlign: 'center',
//     color: '#000',
//   },
});

export default InputSelectUnits;
