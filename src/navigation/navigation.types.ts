import {ComponentType} from "react";

export type TypeRootStackParamList = {
    // Guest screens
    Welcome: undefined;
    SignIn: undefined;
    SignUp: undefined;

    // User screens
    // UserTabs: undefined;
    HomeMain: undefined;
    Settings: undefined;
    Profile: undefined;
    AddTodo: undefined;
    EditTodo: {todoId: number};
}

export interface IRoute {
    name: keyof TypeRootStackParamList;
    component: ComponentType
}
