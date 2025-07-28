import {ComponentType} from "react";

export type TypeRootStackParamList = {
    // Guest screens
    Welcome: undefined;

    // User screens
    Home: undefined;
}

export interface IRoute {
    name: keyof TypeRootStackParamList;
    component: ComponentType
}
