import {create} from 'zustand';
import {persist, createJSONStorage} from 'zustand/middleware';
import {mmkvStorage} from "@/store/mmkv";
import {ITokens, IUser} from './types';

interface AuthState {
    user: IUser | null;
    isAuthenticated: boolean;
    accessToken: string;
    refreshToken: string;

    setUser: (user: IUser | null) => void;
    setTokens: ({access, refresh}: ITokens) => void;
    setIsAuthenticated: (isAuthenticated: boolean) => void;
    logout: () => void
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            isAuthenticated: false,
            accessToken: '',
            refreshToken: '',

            setUser: (user: IUser | null) => set({user}),
            setTokens: ({access, refresh}: ITokens) => set({accessToken: access, refreshToken: refresh}),
            setIsAuthenticated: (isAuthenticated: boolean) => set({isAuthenticated}),
            logout: () => set({user: null, isAuthenticated: false, accessToken: '', refreshToken: ''})
        }),
        {
            name: 'auth-storage',
            storage: createJSONStorage(() => mmkvStorage),
            // Parts to persist
            partialize: (state) => ({
                isAuthenticated: state.isAuthenticated,
                accessToken: state.accessToken,
                refreshToken: state.refreshToken
            }),
        }
    )
);
