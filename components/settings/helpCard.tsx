import React, {useMemo, useState, useCallback, useRef, useEffect} from "react";
import {View, Text, Animated, StyleSheet, Pressable} from "react-native";

export type HelpItem = {
    id: string;
    title: string;
    content: string;
};

type HelpCardProps = {
    item: HelpItem;
    expanded: boolean;
    onToggle: (id: string) => void;
};

const HelpCard = React.memo(function HelpCard({item, expanded, onToggle}: HelpCardProps
) {
    const rotation = useRef(new Animated.Value(expanded ? 1 : 0)).current;

    useEffect(() => {
        Animated.timing(rotation, {
            toValue: expanded ? 1 : 0,
            duration: 200,
            useNativeDriver: true,
        }).start();
    }, [expanded, rotation]);

    const rotate = rotation.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '180deg']
    });

    return (
        <View style={styles.card}>
            <Pressable
                onPress={() => onToggle(item.id)}
                accessibilityState={{ expanded }}
                style={styles.header}>

                <Text style={styles.title}>{item.title}</Text>
                <Animated.View style={{transform: [{rotate}]}}>
                    <View style={styles.chevron}/>
                </Animated.View>
            </Pressable>

            {expanded && (
                <View style={styles.body}>
                    <Text style={styles.content}>{item.content}</Text>
                </View>
            )}
        </View>
    );
});

export default HelpCard;

const styles = StyleSheet.create({
    card: {
        borderWidth: 1,
        borderRadius: 14,
        marginBottom: 10,
        overflow: 'hidden'
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        gap: 12,
    },
    title: {
        flex: 1,
        fontSize: 16,
        fontWeight: '600'
    },
    // Chevron drawn with borders so no icon package is needed.
    chevron: {
        width: 10,
        height: 10,
        borderRightWidth: 2,
        borderBottomWidth: 2,
        transform: [{
            rotate: '45deg'
        }],
        marginTop: -4,
    },
    body: {
        paddingHorizontal: 16,
        paddingBottom: 14
    },

    content: {
        fontSize: 15,
        lineHeight: 22
    },
});