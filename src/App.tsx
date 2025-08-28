import React, {useEffect} from 'react';
import '../global.css'
import {GluestackUIProvider} from "@/components/ui/gluestack-ui-provider";
import {initialWindowMetrics, SafeAreaProvider} from 'react-native-safe-area-context';
import {Navigator} from "@/navigation/navigator";
import {QueryClientProvider} from "@tanstack/react-query";
import {useMMKVDevTools} from "@dev-plugins/react-native-mmkv";
import mmkvStorage from "@/store/mmkv";
import * as Clipboard from "expo-clipboard";
import {DevToolsBubble} from "react-native-react-query-devtools";
import {queryClient} from "@/config/tanstack-instance";
import {useNotificationStore} from "@/store/notifications/notification-store";
import {PermissionsAndroid} from "react-native";
import messaging from '@react-native-firebase/messaging';

export function App() {
    useMMKVDevTools({storage: mmkvStorage})

    const onCopy = async (text: string) => {
        try {
            // For Expo:
            await Clipboard.setStringAsync(text);
            // OR for React Native CLI:
            // await Clipboard.setString(text);
            return true;
        } catch {
            return false;
        }
    };

    const requestPermission = async () =>{
        await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);
        const authstatus= await messaging().requestPermission();
        const enabled= authstatus === messaging.AuthorizationStatus.AUTHORIZED
        if (enabled) {
            const token =await messaging().getToken();
            console.log("the token is = ", token);
            // send this token to server and save it for future use
        }
    };


    useEffect(() => {
        useNotificationStore.getState().initializeNotifications().catch(console.error);
    }, []);

    return (
        <>
            <GluestackUIProvider>
                <QueryClientProvider client={queryClient}>

                    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
                        <Navigator/>
                    </SafeAreaProvider>
                    {/* Only show DevToolsBubble in development */}
                    {__DEV__ && <DevToolsBubble onCopy={onCopy} queryClient={queryClient}/>}
                </QueryClientProvider>
            </GluestackUIProvider>
        </>
    );
}
