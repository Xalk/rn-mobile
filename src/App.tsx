import React from 'react';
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

    return (
        <>
            <GluestackUIProvider>
                <QueryClientProvider client={queryClient}>

                    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
                        <Navigator/>
                    </SafeAreaProvider>
                    <DevToolsBubble onCopy={onCopy} queryClient={queryClient}/>


                </QueryClientProvider>
            </GluestackUIProvider>
        </>
    );
}
