import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React from 'react';
import {TypeRootStackParamList} from "@/navigation/navigation.types";
import {guestRoutes} from "@/navigation/routes";

const GuestStack = createNativeStackNavigator<TypeRootStackParamList>();

const GuestNavigator = () => (
    <GuestStack.Navigator screenOptions={{headerShown: false}}>
        {guestRoutes.map(route => (
            <GuestStack.Screen key={route.name} name={route.name} component={route.component}/>
        ))}
    </GuestStack.Navigator>
);

export default GuestNavigator;
