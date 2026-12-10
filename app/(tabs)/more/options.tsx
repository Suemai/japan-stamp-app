import React, {useRef, useState, version} from "react";
import {ScrollView, Text, View, StyleSheet, Pressable, Modal, Animated, Alert} from "react-native";
import {MaterialIcons} from "@expo/vector-icons";
import {colours} from "@/constants/colours";
import {router} from "expo-router";
import LanguageOptions from "@/components/settings/languageOptions";
import {TrueSheet} from "@lodev09/react-native-true-sheet";

/*
Notes for Settings
- show unobtainable stamps?
- Proximity alerts
    -> radius
    -> battery optimisation -> only when app open or background checks

- Alerts will need to be replaced with our own alerts model so it fits with the scheme
*/

const languages = [
    {code: "en", label: "English"},
    {code: "ja", label: "日本語"},
    {code: "zh-tw", label: "繁体中文"},
    {code: "zh-cn", label: "简体中文"},
    {code: "cy", label: "Cymraeg"},
]

type RowProps = {
    icon: keyof typeof MaterialIcons.glyphMap,
    title: string,
    value?: string,
    onPress?: () => void,
};


function Section({title, children,}: { title: string; children: React.ReactNode; }) {
    return (
        <View style={styles.section}>
            <Text style={styles.sectionTitle}>{title}</Text>
            <View style={styles.group}>{children}</View>
        </View>
    );
}

function SettingsRow({icon, title, value, onPress}: RowProps) {
    return (
        <Pressable
            onPress={onPress}
            style={styles.row}>
            <MaterialIcons name={icon}
                           size={22}
                           color={colours.secondary.dark}
                           style={styles.rowIcon}/>

            <View style={styles.rowContent}>
                <Text style={styles.rowTitle}>{title}</Text>
                {value ?
                    <Text
                        style={styles.rowValue}
                        numberOfLines={1}>
                        {value}
                    </Text> : null}
                <MaterialIcons
                    name="chevron-right"
                    size={30}
                    color={colours.secondary.light}
                />
            </View>
        </Pressable>
    )
}


export default function Options() {
    const [pressed, setPressed] = useState(false);
    const [language, setLanguage] = useState("English");
    const langSheetRef = useRef<TrueSheet>(null);

    {/* Storage settings */
    }
    const checkForUpdates = () => {
        Alert.alert("Check for Updates",
            "You are always using the latest version of the app. No need to check!");
    }

    const clearCache = () => {
        Alert.alert("Clear Cache",
            "Cache cleared successfully!");
    }

    const clearFilter = () => {
        Alert.alert("Clear Filter",
            "Filters cleared successfully!");
    }

    {/* App settings */}
    const showVersion = (value: string) => {
        Alert.alert("App Version",
            "Why are you pressing this? You can see it before pressing it... \n\n" +
            `but it's version ${value}`);
    }

    const showAbout = () =>
        Alert.alert(
            'About Stamp',
            `Catalogue, track and enjoy your stamp collection.`
        );


    return (
        <ScrollView
            style={styles.screen}
            contentContainerStyle={styles.container}>

            <View style={styles.header}>
                <View>
                    <Text style={styles.heading}>Settings</Text>
                </View>
            </View>

            {/* profile */}
            <Pressable
                onPress={() => router.push("/(tabs)/more/profile")}
                onPressIn={() => setPressed(true)}
                onPressOut={() => setPressed(false)}
                style={[styles.accountCard,
                    pressed && {
                        backgroundColor: colours.secondary.dark2
                    }]}>
                <View style={styles.avatar}>
                    {/* Replace with the user's uploaded profile image */}
                    <MaterialIcons
                        name="person"
                        size={36}
                        color={colours.secondary.dark}
                    />
                </View>

                <View style={styles.accountInfo}>
                    <Text style={styles.accountName}>Stamp Explorer</Text>
                    <Text style={styles.accountType}>Anonymous Account</Text>
                    <Text style={styles.profileEdit}>View and edit profile</Text>
                </View>

                <MaterialIcons
                    name="chevron-right"
                    size={30}
                    color={colours.secondary.light}
                />
            </Pressable>

            <Section title={"Preferences"}>
                <SettingsRow
                    icon={"language"}
                    title={"Language"}
                    value={language}
                    onPress={() => {
                        langSheetRef.current?.present();
                    }}
                />
            </Section>

            <Section title={"Storage"}>
                {/* Change what is needed here, this was brought over from the old app */}
                <SettingsRow
                    icon={"filter-alt"}
                    title={"Clear Filter"}
                    onPress={clearFilter}
                />
                <View style={styles.divider}/>
                <SettingsRow
                    icon={"image"}
                    title={"Clear Cache"}
                    onPress={clearCache}
                />
            </Section>

            <Section title={"App"}>
                <SettingsRow
                    icon={"update"}
                    title={"Check for updates"}
                    onPress={checkForUpdates}
                />
                <View style={styles.divider}/>
                <SettingsRow
                    icon={"short-text"}
                    title={"Version"}
                    value={"1.0.0"}
                    onPress={() => showVersion("1.0.0")}
                />
                <View style={styles.divider}/>
                <SettingsRow
                    icon={"help-outline"}
                    title={"Help"}
                    onPress={() => router.push('/(tabs)/more/help')}
                />
                <View style={styles.divider}/>
                <SettingsRow
                    icon={"info"}
                    title={"About"}
                    onPress={showAbout}
                />
            </Section>

            <LanguageOptions
                sheetRef={langSheetRef}
                selectedLanguage={language}
                languages={languages}
                onSelect={(language) => {
                    setLanguage(language);
                    langSheetRef.current?.dismiss();
                }}
            />
        </ScrollView>
    );
}
const styles = StyleSheet.create({
    screen: {
        flex: 1,
    },
    container: {
        paddingHorizontal: 20,
        paddingTop: 30,
        paddingBottom: 110,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 22,
    },
    heading: {
        fontSize: 29,
        fontWeight: "700",
    },
    accountCard: {
        backgroundColor: colours.secondary.default,
        borderRadius: 20,
        padding: 18,
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 26,
    },
    avatar: {
        width: 62,
        height: 62,
        borderRadius: 31,
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        backgroundColor: colours.border,
    },
    accountInfo: {
        flex: 1,
        marginLeft: 14,
        gap: 3,
    },
    accountName: {
        fontSize: 17,
        fontWeight: "700",
    },
    accountType: {
        fontSize: 15,
        marginTop: 2,
    },
    profileEdit: {
        fontSize: 13,
        fontWeight: "500",
    },

    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 15,
        fontWeight: "600",
        letterSpacing: 1,
        marginBottom: 10,
        marginLeft: 4,
    },

    row: {
        minHeight: 52,
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        paddingVertical: 14,
        paddingHorizontal: 15,
    },
    rowIcon: {
        marginRight: 14,
        width: 24,
        alignItems: "center",
        justifyContent: "center",
    },
    rowContent: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
    },
    rowTitle: {
        flex: 1,
        fontSize: 15,
        fontWeight: "600",
        color: colours.text.primary
    },
    rowValue: {
        fontSize: 15,
        color: colours.text.primary,
        lineHeight: 17,
        marginRight: 4,
        maxWidth: 160
    },

    group: {
        backgroundColor: colours.secondary.default,
        borderRadius: 18,
        paddingHorizontal: 10,
    },
    divider: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: "#F0EFF6",
        marginLeft: 50,
    },
});