import React from "react";
import {TrueSheet} from "@lodev09/react-native-true-sheet";
import {colours} from "@/constants/colours";
import {Pressable, StyleSheet, Text, View} from "react-native";
import {MaterialIcons} from "@expo/vector-icons";

interface Props{
    sheetRef: React.RefObject<TrueSheet | null>;
    languages: {code: string, label: string}[];
    selectedLanguage: string;
    onSelect: (code: string) => void;
}

export default function LanguageOptions({ sheetRef, languages, selectedLanguage, onSelect }: Props) {

    return (
        <TrueSheet
            ref={sheetRef}
            detents={["auto", 0.5, 1]}
            cornerRadius={16}
            grabber={false}
        >
            <View style={styles.modalContent}>
                <Text style={styles.modalTitle}>Select Language</Text>
                {languages.map((lang) => (
                    <Pressable
                        style={styles.modalOption}
                        key={lang.code}
                        onPress={() => {
                            onSelect(lang.label);
                        }}
                        accessibilityRole="radio"
                        accessibilityState={{ checked: selectedLanguage === lang.label }}
                    >
                        <Text style={styles.modalOption}>{lang.label}</Text>
                        {selectedLanguage === lang.label &&
                            <MaterialIcons
                                name="check-circle-outline"
                                size={22}
                                color={colours.secondary.dark}
                            />}
                    </Pressable>
                ))}
            </View>
        </TrueSheet>
    );
}

const styles = StyleSheet.create({

    modalContent: {
        backgroundColor: colours.secondary.light,
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 36
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: colours.text.primary,
        marginBottom: 8
    },
    modalOption: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 8,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: colours.border
    },
})