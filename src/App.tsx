import React from 'react';
import '../global.css'
import {GluestackUIProvider} from "@/components/ui/gluestack-ui-provider";
import {initialWindowMetrics, SafeAreaProvider} from 'react-native-safe-area-context';
import {Navigator} from "@/navigation/navigator";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {useMMKVDevTools} from "@dev-plugins/react-native-mmkv";
import mmkvStorage from "@/store/mmkv";

const queryClient = new QueryClient()

export function App() {
    useMMKVDevTools({storage: mmkvStorage})

    return (
        <>
            <GluestackUIProvider>
                <QueryClientProvider client={queryClient}>
                    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
                        <Navigator/>
                    </SafeAreaProvider>
                </QueryClientProvider>
            </GluestackUIProvider>
        </>
    );
}
