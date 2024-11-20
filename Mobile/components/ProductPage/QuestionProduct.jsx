import React from "react";
import SectionWithName from "./SectionWithName";
import { View, StyleSheet, TextInput, Text } from "react-native";
import CustomButton from "../CustomButton";

const QuestionProduct = () => {
    return (
        <SectionWithName title="Question">
            <View style={styles.container}>
                <View style={styles.inputContainer}>
                    <TextInput style={styles.input}></TextInput>
                    <View style={styles.buttonContainer}><CustomButton title="Ask"/></View>
                    <Text style={styles.lastQuestions}>Last questions</Text>
                    <View style={styles.questionsContainer}>
                        
                    </View>
                </View>
            </View>
        </SectionWithName>
    );
}

const styles = StyleSheet.create ({
    container: {
        padding: 16
    },
    input: {
        borderRadius: 10,
        height: 100,
        borderWidth: 1,
        borderColor: '#00000026',
    },
    buttonContainer: {
        width: 57,
        height: 34,
        alignSelf: "flex-end"
    },
    inputContainer: {
        gap: 12,
    },
    lastQuestions: {
        fontSize: 16,
    },
    questionsContainer: {
        height: 67,
    }
});

export default QuestionProduct;