import { TypeRootStackParamList } from '@/navigation/navigation.types'
import {icons} from "lucide-react-native";

export interface IMenuItem {
	iconName: keyof typeof icons
	path: keyof TypeRootStackParamList
}

export type TypeNavigate = (screenName: keyof TypeRootStackParamList) => void
