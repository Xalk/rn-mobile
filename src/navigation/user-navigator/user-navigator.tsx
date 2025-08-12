import React, {FC} from 'react';
import UserTabBar from "@/components/layouts/user-bottom-tab";
import SettingsScreen from "@/navigation/user-navigator/settings-screen/settings-screen";
import ProfileScreen from "@/navigation/user-navigator/profile-screen/profile-screen";
import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import HomeStackNavigator from "@/navigation/user-navigator/home-nav-stack";
import {createNativeStackNavigator} from "@react-navigation/native-stack";
import NotificationsScreen from "@/navigation/user-navigator/notifications-screen/notifications-screen";

interface UserTabNavigatorProps {

}

const UserTabNavigator: FC<UserTabNavigatorProps> = ({}) => {
    const Tab = createBottomTabNavigator();

    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false
            }}
            tabBar={(props) => <UserTabBar {...props} />}
        >
            <Tab.Screen
                name="Home"
                component={HomeStackNavigator}
            />
            <Tab.Screen name="Settings" component={SettingsScreen}/>
            <Tab.Screen name="Profile" component={ProfileScreen}/>
        </Tab.Navigator>
    );
};

const AppNavigator = () => {
    const RootStack = createNativeStackNavigator();

    return (
            <RootStack.Navigator screenOptions={{ headerShown: false }}>
                <RootStack.Screen name="MainTabs" component={UserTabNavigator} />
                <RootStack.Screen name="Notifications" component={NotificationsScreen} />
            </RootStack.Navigator>
    );
};

export default AppNavigator;
