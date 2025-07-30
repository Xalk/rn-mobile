import {createNativeStackNavigator} from "@react-navigation/native-stack";
import {TypeRootStackParamList} from "@/navigation/navigation.types";
import {userRoutes} from "@/navigation/routes";
import React from "react";

const UserStack = createNativeStackNavigator<TypeRootStackParamList>();

const UserNavigator = () => {


    return (
        <UserStack.Navigator screenOptions={{headerShown: false}}>
            {userRoutes.map(route => (
                <UserStack.Screen key={route.name} name={route.name} component={route.component}/>
            ))}
        </UserStack.Navigator>
    )
};

export default UserNavigator;
