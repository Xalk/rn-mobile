import {IRoute} from "./navigation.types";
import WelcomeScreen from "@/navigation/guest-navigator/welcome-screen/welcome-screen";
import HomeScreen from "@/navigation/user-navigator/home-screen/home-screen";
import SignInScreen from "@/navigation/guest-navigator/signin-screen/signin-screen";
import SignUpScreen from "@/navigation/guest-navigator/signup-screen/signup-screen";

export const guestRoutes: IRoute[] = [
    {
        name: 'Welcome',
        component: WelcomeScreen
    },
    {
        name: 'SignIn',
        component: SignInScreen
    },
    {
        name: 'SignUp',
        component: SignUpScreen
    }
]

export const userRoutes: IRoute[] = [
    {
        name: 'Home',
        component: HomeScreen
    }
]
