import React, { useEffect, useState } from "react";
import Template from "../../../components/navigation/Template";
import { FlatList, StyleSheet, View } from "react-native";
import CustomCategory from "../../../components/CustomCategory"; 
import FraganceIcon from "../../../assets/icons/fraganceIcon.svg";  
import service from '../../../service/Api'
import { useRouter } from 'expo-router';




export default function Categories() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const router = useRouter();


    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const data = await service.getCategories();
                setCategories(data);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };
        fetchCategories();
    }, []);

    return (
        <Template name="Categories">
            <View style={styles.container}>
                <FlatList
                    data={categories}
                    renderItem={({ item }) => (
                        <CustomCategory title={item.name} 
                        image={() => <FraganceIcon/>}  
                        onPress={() => router.push(`/(tabs)/categories/${item.id}`)} />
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