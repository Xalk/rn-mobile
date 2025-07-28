import {ComponentType} from "react";

export type TypeRootStackParamList = {
    Welcome: undefined;
}

export interface IRoute {
    name: keyof TypeRootStackParamList;
    component: ComponentType
}
