import {createNativeStackNavigator} from "@react-navigation/native-stack";
import {TypeRootStackParamList} from "@/navigation/navigation.types";
import {userRoutes} from "@/navigation/routes";
import React from "react";

const HomeStack = createNativeStackNavigator<TypeRootStackParamList>();

const HomeStackNavigator = () => {


    return (
        <HomeStack.Navigator screenOptions={{headerShown: false}}>
            {userRoutes.map(route => (
                <HomeStack.Screen key={route.name} name={route.name} component={route.component}/>
            ))}
        </HomeStack.Navigator>
    )
};

export default HomeStackNavigator;
