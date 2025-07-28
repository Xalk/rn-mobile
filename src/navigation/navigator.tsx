import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import {StatusBar, useColorScheme} from 'react-native';
import GuestNavigator from "@/navigation/guest-navigator/guest-navigator";

export const Navigator = () => {
    const colorScheme = useColorScheme();
    const navigator = <GuestNavigator />

    return (
        <>
            <NavigationContainer>
                <StatusBar
                    barStyle={colorScheme === 'dark' ? 'light-content' : 'dark-content'}
                    backgroundColor="transparent"
                    translucent
                />
                {navigator}
            </NavigationContainer>
        </>
    );
};
