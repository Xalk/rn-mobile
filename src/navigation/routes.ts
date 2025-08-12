import {IRoute} from "./navigation.types";
import WelcomeScreen from "@/navigation/guest-navigator/welcome-screen/welcome-screen";
import SignInScreen from "@/navigation/guest-navigator/signin-screen/signin-screen";
import SignUpScreen from "@/navigation/guest-navigator/signup-screen/signup-screen";
import SettingsScreen from "@/navigation/user-navigator/settings-screen/settings-screen";
import ProfileScreen from "@/navigation/user-navigator/profile-screen/profile-screen";
import HomeScreen from "@/navigation/user-navigator/home-nav-stack/home-screen/home-screen";
import AddTodoScreen from "@/navigation/user-navigator/home-nav-stack/add-todo-screen/add-todo-screen";
import EditTodoScreen from "@/navigation/user-navigator/home-nav-stack/edit-todo-screen/edit-todo-screen";
import NotificationsScreen from "@/navigation/user-navigator/notifications-screen/notifications-screen";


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
        name: 'HomeMain',
        component: HomeScreen
    },
    {
        name: 'Settings',
        component: SettingsScreen
    },
    {
        name: 'Profile',
        component: ProfileScreen
    },
    {
        name: 'AddTodo',
        component: AddTodoScreen
    },
    {
        name: 'EditTodo',
        component: EditTodoScreen
    },
    {
        name: 'Notifications',
        component: NotificationsScreen
    }
]
