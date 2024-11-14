import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import StarIcon from "../assets/icons/starIcon.svg";
import StarIconFilled from "../assets/icons/starIconFilled.svg";
import { useState } from 'react';

const FavButton = () => {

    const [isLiked, setIsLiked] = useState(false);

    const toggleLiked = async () => {
            setIsLiked(!isLiked);
    };

    return (
        <TouchableOpacity  onPress={toggleLiked}>
            <View style={styles.container}>
                {isLiked ? <StarIconFilled/> : <StarIcon/>}
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        width: 32,
        height: 32,
        borderRadius: 50,
        borderWidth: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    img: {
        width: 20,
        height: 20,
    },
});

export default FavButton;