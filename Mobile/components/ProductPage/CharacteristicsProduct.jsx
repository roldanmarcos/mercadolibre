import React from "react";
import SectionWithName from "./SectionWithName";
import { View, StyleSheet, Text } from "react-native";

const CharacteristicsProduct = () => {
    return (
        <SectionWithName title="Characteristics">
            <View style={styles.container}>
                <Text style={styles.item}>Color: Rosita</Text>
                <Text style={styles.item}>Size: M</Text>
                <Text style={styles.item}>Material: Algodón</Text>
                <Text style={styles.item}>Peso: 250g</Text>
                <Text style={styles.item}>Material: Algodón</Text>
                <Text style={styles.item}>Peso: 250g</Text>
                <Text style={styles.item}>Material: Algodón</Text>
                <Text style={styles.item}>Peso: 250g</Text>
            </View>
        </SectionWithName>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        flexWrap: "wrap",
        paddingLeft: 8,
    },
    item: {
        width: "50%",
        paddingVertical: 5,
    },
});

export default CharacteristicsProduct;