import {IRoute} from "./navigation.types";
import WelcomeScreen from "@/navigation/GuestNavigator/WelcomeScreen/WelcomeScreen";

export const routes: IRoute[] = [
    {
        name: 'Welcome',
        component: WelcomeScreen
    },
]
