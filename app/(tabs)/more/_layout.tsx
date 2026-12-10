import { Stack } from 'expo-router';
import React from "react";

const _layout = () => {{
    return (
        <Stack screenOptions={{
            headerTintColor: '#1F3A5F',
            headerShadowVisible: false,
            headerStyle: {
                backgroundColor: '#F4F6F9'
            }
        }}>
            <Stack.Screen
                name="options"
                options={{
                    title: 'Settings',
                    headerShown: false,
            }} />
            <Stack.Screen
                name="profile"
                options={{
                    title: 'Profile',
                    headerShown: false,
                    animationTypeForReplace: 'push',
                    animation:'slide_from_right'
            }} />
            <Stack.Screen
                name="help"
                options={{
                    title: 'Help',
                    headerShown: false,
                    animationTypeForReplace: 'push',
                    animation:'slide_from_right'
                }} />
        </Stack>
    );
}}

export default _layout

