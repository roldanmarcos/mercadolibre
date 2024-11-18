import React from "react";
import { TextInput, StyleSheet, Text, View } from "react-native";

const InputWithName = ({ title, example, value, onChangeText, secureTextEntry, autoCapitalize }) => {
    // Establece autoCapitalize en "sentences" por defecto, a menos que se pase "none" como parámetro.
    const capitalizeSetting = autoCapitalize !== undefined ? autoCapitalize : "sentences";

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{title}</Text>
            <TextInput
                style={styles.input}
                placeholder={example}
                value={value}
                onChangeText={onChangeText}
                secureTextEntry={secureTextEntry}
                autoCapitalize={capitalizeSetting} // Aplica la configuración determinada
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        height: 59,
        width: '100%',
        marginBottom: 16,
    },
    title: {
        color: 'black',
        fontSize: 16,
    },
    input: {
        height: 32,
        borderWidth: 1,
        borderRadius: 2,
        borderColor: '#ccc',
        paddingHorizontal: 10,
        marginTop: 8,
    },
});

export default InputWithName;