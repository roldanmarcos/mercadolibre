import React from "react";
import { StyleSheet, TouchableHighlight, Image } from "react-native";
import starIcon from "../assets/icons/starIcon.svg";
import starIconFilled from "../assets/icons/starIconFilled.svg";
import { useState } from 'react';

const FavButton = () => {

    const [isLiked, setIsLiked] = useState(false);

    const toggleLiked = async () => {
            setIsLiked(!isLiked);
    };

    return (
        <TouchableHighlight style={styles.container} onPress={toggleLiked}>
            <Image style={styles.img} source={isLiked ? starIconFilled : starIcon}></Image>
        </TouchableHighlight>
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