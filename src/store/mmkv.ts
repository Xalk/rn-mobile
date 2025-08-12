import {MMKV} from "react-native-mmkv";
import {useMMKVDevTools} from "@dev-plugins/react-native-mmkv";

const storage = new MMKV();

// MMKV storage adapter for Zustand
export const mmkvStorage = {
    setItem: (name: string, value: string) => {
        return storage.set(name, value);
    },
    getItem: (name: string) => {
        const value = storage.getString(name);
        return value ?? null;
    },
    removeItem: (name: string) => {
        return storage.delete(name);
    },
    clearAll: (): void => {
        storage.clearAll();
    },
};

export default storage

