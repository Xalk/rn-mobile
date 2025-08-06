import React from 'react';
import {View} from 'react-native';
import {BottomTabBarProps} from '@react-navigation/bottom-tabs';
import {TabButton} from "./tab-button";
import {icons} from "lucide-react-native";

export interface TabItem {
    name: string;
    iconName:  keyof typeof icons;
    label: string;
    badge?: number;
    showBadge?: boolean;
}

export const tabItems: TabItem[] = [
    { name: 'Home', iconName: 'NotebookText', label: 'Home' },
    { name: 'Settings', iconName: 'Bolt', label: 'Settings' },
    { name: 'Profile', iconName: 'UserRound', label: 'Profile', badge: 2, showBadge: true },
];



const UserTabBar: React.FC<BottomTabBarProps> = ({
                                                     state,
                                                     navigation
                                                 }) => {
    return (
        <View className="bg-white border-t border-gray-200 shadow-lg dark:bg-gray-800">
            <View className="flex-row px-2 py-3 pb-6">
                {state.routes.map((route, index) => {
                    const isFocused = state.index === index;
                    const tabItem = tabItems.find(item => item.name === route.name);

                    if (!tabItem) return null;

                    return (
                        <TabButton
                            key={route.key}
                            item={tabItem}
                            isFocused={isFocused}
                            onPress={() => navigation.navigate(route.name)}
                        />
                    );
                })}
            </View>
        </View>
    );
};

export default UserTabBar;
