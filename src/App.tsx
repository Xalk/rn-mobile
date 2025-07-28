import React from 'react';
import '../global.css'
import {GluestackUIProvider} from "@/components/ui/gluestack-ui-provider";
import {initialWindowMetrics, SafeAreaProvider} from 'react-native-safe-area-context';
import {Navigator} from "@/navigation/Navigator";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";

const queryClient = new QueryClient()

export function App() {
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
