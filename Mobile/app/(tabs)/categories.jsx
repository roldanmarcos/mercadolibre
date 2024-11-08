import React from "react";
import Template from "../../components/navigation/Template";
import { FlatList, StyleSheet, View } from "react-native";
import CustomCategory from "../../components/CustomCategory"; 
import fraganceIcon from "../../assets/icons/fraganceIcon.svg";  // Asegúrate de que esta ruta y el archivo sean correctos
import service from '../../service/Api'


const categories = [
    { id: "1", title: "Furniture" },
    { id: "2", title: "Beauty" },
    { id: "3", title: "Fragrances" },
    { id: "4", title: "Groceries" },
    // Agrega más categorías si es necesario
];

export default function Categories() {
    return (
        <Template name="Categories">
            <View style={styles.container}>
                <FlatList
                    data={categories}
                    renderItem={({ item }) => (
                        <CustomCategory title={item.title} image={fraganceIcon} />
                    )}
                    keyExtractor={(item) => item.id}
                    numColumns={2}  // Dos columnas
                    contentContainerStyle={styles.grid}
                    showsVerticalScrollIndicator={false}
                />
            </View>
        </Template>
    );
}

const styles = StyleSheet.create({
    container: {
        alignSelf: 'center',
        marginVertical: 16,
        marginHorizontal: 10,
        overflow: 'hidden',
    },
    grid: {
        alignItems: 'center',
        paddingBottom: 80,
    },
});