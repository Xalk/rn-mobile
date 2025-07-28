import React from 'react';
import {initialWindowMetrics, SafeAreaProvider} from 'react-native-safe-area-context';
import {Navigator} from "@/navigation/Navigator";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";

const queryClient = new QueryClient()

export function App() {
    return (
        <>
            <QueryClientProvider client={queryClient}>
                <SafeAreaProvider initialMetrics={initialWindowMetrics}>
                    <Navigator/>
                </SafeAreaProvider>
            </QueryClientProvider>
        </>
    );
}
