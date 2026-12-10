import {FlatList, LayoutAnimation, StyleSheet, Text, View} from 'react-native';
import helpCard, {HelpItem} from "@/components/settings/helpCard";
import {useCallback, useState} from "react";
import HelpCard from "@/components/settings/helpCard";

const help_items: HelpItem[] = [
    {
        id:"howto",
        title: "How to Search",
        content: "1. Search for the location you are looking for by dragging the map or using the search bar. \n\n" +
            "2. Press the 'Search this area' button to search for stamps in that area. \n" +
            "Note: If you are looking for a specific stamp, it is recommended to search the location first then use the 'Search this area' button. \n\n" +
            "3. You can also filter stamps by category using the filter button."
    },
    {
        id: "notes",
        title: "Things to Note",
        content: "1. The stamps in questions are different to the shrine or temple seals that are available at temples ans shrines. " +
            "If you do plan on collecting them, you can use the app to make a record of them, if you wish." +
            "However, there are no current plans to implement them. Maybe in the future. \n" +
            "2. App updates may come incredibly slow, so bare with us. \n" +
            "3. This app is by no means a full compulsory list of stamps, meaning that not all stamps available will be on the app."
    },
    {
        id: "search",
        title: "Search",
        content: "Use the top filters to search. " +
            "For any specific stamps, it is recommended to search the location then use the search this area button."
    },
    {
        id: "hints",
        title: "Hints and Tips",
        content:"To help you maximise your stamp gains, here are a few general locations where stamps are located: \n" +
            "1. Tourist Information Centres \n" +
            "2. Museums \n" +
            "3. Castles \n" +
            "4. Airports \n" +
            "5. Train stations \n" +
            "6. Roadside stations \n" +
            "7. Observation towers \n" +
            "8. Certain events like Comiket \n" +
            "9. Basically any tourist attraction \n" +
            "10. Some cafes \n" +
            "And last but not least, if you are ever in doubt, just ask the staff. If you don't ask, you don't get! \n" +
            "Now go stamp 'em all!"
    },
    {
        id: "data",
        title: "Personal Data",
        content: "No personal data is collected by this app. " +
            "The only data that is stored is the stamps you have collected, which is stored locally on your device. " +
            "Anything else, I have no idea for now. I need to edit this at a later stage. ~ehe"
    }
]

type HelpProps = {
    initialItemId?: string;
};

const Help = ({ initialItemId }: HelpProps) => {

    const [openId, setOpenId] = useState<string | null>(initialItemId ?? null);

    const toggle = useCallback((id: string) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setOpenId((prev) => (prev === id ? null : id));
    }, []);

    return (
        <FlatList
            data={help_items}
            contentContainerStyle={styles.list}
            keyExtractor={(item) => item.id}
            extraData={openId}
            ListHeaderComponent={
            <Text style={[styles.header]}>How can we help?</Text>}

            renderItem={({ item }) => (
                <HelpCard
                    item={item}
                    expanded={openId === item.id}
                    onToggle={toggle}
                />
            )}
        />
    )
}

const styles = StyleSheet.create({
    list: {
        padding: 16,
        paddingBottom: 32
    },
    header: {
        marginTop: 32,
        fontSize: 28,
        fontWeight: '700',
        marginBottom: 16,
        letterSpacing: -0.4
    },
});

export default Help