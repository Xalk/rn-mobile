import {NavigationContainer} from '@react-navigation/native';
import React, {useMemo} from 'react';
import {StatusBar, useColorScheme} from 'react-native';
import GuestNavigator from "@/navigation/guest-navigator/guest-navigator";
import UserNavigator from "@/navigation/user-navigator/user-navigator";
import {useAuthStore} from "@/store/auth/auth-store";

export const Navigator = () => {
    const colorScheme = useColorScheme();
    const {isAuthenticated} = useAuthStore()
    const navigator = useMemo(() => (isAuthenticated ? (<UserNavigator/>) : <GuestNavigator/>), [isAuthenticated]);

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
