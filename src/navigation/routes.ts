import {IRoute} from "./navigation.types";
import WelcomeScreen from "@/navigation/guest-navigator/welcome-screen/welcome-screen";
import HomeScreen from "@/navigation/user-navigator/home-screen/home-screen";

export const guestRoutes: IRoute[] = [
    {
        name: 'Welcome',
        component: WelcomeScreen
    },
]

export const userRoutes: IRoute[] = [
    {
        name: 'Home',
        component: HomeScreen
    }
]
