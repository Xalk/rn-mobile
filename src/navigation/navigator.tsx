import {NavigationContainer, useNavigationContainerRef} from '@react-navigation/native';
import React, {useEffect, useMemo, useState} from 'react';
import {StatusBar, useColorScheme} from 'react-native';
import GuestNavigator from "@/navigation/guest-navigator/guest-navigator";
import UserNavigator from "@/navigation/user-navigator/user-navigator";
import {useAuthStore} from "@/store/auth/auth-store";
import BottomMenu from "@/components/layouts/default-layout/bottom-menu";

export const Navigator = () => {
    const colorScheme = useColorScheme();
    const {isAuthenticated} = useAuthStore()
    const navigator = useMemo(() => (isAuthenticated ? (<><UserNavigator/></>) : <GuestNavigator/>), [isAuthenticated]);

    const [currentRoute, setCurrentRoute] = useState<string | undefined>(
        undefined
    )

    const navRef = useNavigationContainerRef()

    useEffect(() => {
        setCurrentRoute(navRef.getCurrentRoute()?.name)

        const listener = navRef.addListener('state', () =>
            setCurrentRoute(navRef.getCurrentRoute()?.name)
        )

        return () => {
            navRef.removeListener('state', listener)
        }
    }, [])

    return (
        <>
            <NavigationContainer ref={navRef}>
                <StatusBar
                    barStyle={colorScheme === 'dark' ? 'light-content' : 'dark-content'}
                    backgroundColor="transparent"
                    translucent
                />
                {navigator}
                {
                    isAuthenticated && <BottomMenu nav={navRef.navigate} currentRoute={currentRoute}/>
                }
            </NavigationContainer>
        </>
    );
};
