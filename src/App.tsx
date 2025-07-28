import React from 'react';
import {initialWindowMetrics, SafeAreaProvider} from 'react-native-safe-area-context';
import {Navigator} from "@/navigation/Navigator";

export function App() {
    return (
        <>
            <SafeAreaProvider initialMetrics={initialWindowMetrics}>
                <Navigator/>
            </SafeAreaProvider>
        </>
    );
}
