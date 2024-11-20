import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Image, Modal } from 'react-native';
import ChevronDown from '../../assets/icons/chevronDownIcon.svg';

const InputSelectUnits = ({ quantity, onChange }) => {
    const [showOptions, setShowOptions] = useState(false);
    const [selectedQuantity, setSelectedQuantity] = useState(quantity || 1);

    const quantities = Array.from({ length: quantity }, (_, i) => i + 1);

    const handleOptionClick = (quantity) => {
        setSelectedQuantity(quantity);
        onChange(quantity);
        setShowOptions(false);
    };

    const toggleDropdown = () => {
        setShowOptions(!showOptions);
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.buttonContainer} onPress={toggleDropdown}> 
                <Text style={styles.text}>{selectedQuantity} unit</Text>
                <View style={styles.chevronDown}>
                    <ChevronDown />
                </View>
            </TouchableOpacity>
            {showOptions && ( 
                <Modal transparent={true} animationType="fade" visible={showOptions}>
                    <TouchableOpacity style={styles.modalOverlay} onPress={() => setShowOptions(false)} />
                    <View style={styles.modalContent}>
                        <FlatList
                                data={quantities}
                                keyExtractor={(item) => item.toString()}
                                style={styles.optionsList}
                                // nestedScrollEnabled 
                                renderItem={({ item }) => (
                                    <TouchableOpacity onPress={() => handleOptionClick(item)} style={styles.dropdownItem}>
                                        <Text style={styles.optionText}>{item}</Text>
                                    </TouchableOpacity>
                                )}
                        />
                    </View>
                </Modal>
            )}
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
    modalOverlay: {
        flex: 1,
        backgroundColor: '#00000050', 
        justifyContent: 'center',
        alignItems: 'center'
    },
    modalContent: {
        backgroundColor: 'white',
        padding: 180,
        maxHeight: '33%',
        width: '100%', 
        alignSelf: 'center'
    },
    text: {
        fontSize: 14,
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
    optionsList: {
        position: 'absolute',
        width: '800%',
        backgroundColor: '#FFFFFF',
    },
    dropdownItem: {
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F1F1',
        backgroundColor: '#FFFFFF',
    },
    optionText: {
        textAlign: 'center',
    },
});

export default InputSelectUnits;
