import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import messaging from '@react-native-firebase/messaging';
import { Platform, PermissionsAndroid } from 'react-native';
import {mmkvStorage} from "@/store/mmkv";
import notifee from "@notifee/react-native";
import {useTypedNavigation} from "@/hooks/use-typed-navigation";

const createNotification = (remoteMessage: any) => ({
    id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    title: remoteMessage.notification?.title || 'No Title',
    body: remoteMessage.notification?.body || 'No Body',
    data: remoteMessage.data || {},
    timestamp: new Date().toISOString(),
    read: false,
    type: remoteMessage.data?.type || 'general',
});


export interface Notification {
    id: string;
    title: string;
    body: string;
    data: any;
    timestamp: string;
    read: boolean;
    type: string;
}

interface NotificationState {
    notifications: Notification[];
    fcmToken: string | null;
    hasPermission: boolean;
    isInitialized: boolean;
    unreadCount: number;
    loading: boolean;

    initializeNotifications: () => Promise<void>;
    requestPermission: () => Promise<boolean>;
    getFCMToken: () => Promise<string | null>;
    setupNotificationListeners: () => Promise<void>;
    addNotification: (remoteMessage: any) => void;
    handleNotificationPress: (remoteMessage: any) => void;
    markAsRead: (id: string) => void;
    markAllAsRead: () => void;
    deleteNotification: (id: string) => void;
    clearAllNotifications: () => void;
    refreshNotifications: () => void;
    addMockNotification: () => void;
    getUnreadNotifications: () => Notification[];
    getNotificationsByType: (type: string) => Notification[];
    getNotificationById: (id: string) => Notification | null;
    updateFCMToken: () => Promise<string | null>;
    clearStorage: () => void;
}

export const useNotificationStore = create<NotificationState>()(
    persist(
        (set, get) => ({
            notifications: [],
            fcmToken: null,
            hasPermission: false,
            isInitialized: false,
            unreadCount: 0,
            loading: false,

            initializeNotifications: async () => {
                set({ loading: true });

                try {
                    const hasPermission = await get().requestPermission();

                    if (hasPermission) {
                        const token = await get().getFCMToken();
                        console.log('FCM token:', token);
                        await get().setupNotificationListeners();

                        const unreadCount = get().notifications.filter(n => !n.read).length;
                        set({ isInitialized: true, unreadCount, fcmToken: token });
                    }
                } catch (error) {
                    console.error('Initialization error:', error);
                } finally {
                    set({ loading: false });
                }
            },

            requestPermission: async () => {
                try {
                    let hasPermission = false;

                    if (Platform.OS === 'android') {
                        if (Platform.Version >= 33) {
                            const result = await PermissionsAndroid.request(
                                PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
                            );
                            hasPermission = result === PermissionsAndroid.RESULTS.GRANTED;
                        } else {
                            hasPermission = true;
                        }
                    } else {
                        const status = await messaging().requestPermission();
                        hasPermission =
                            status === messaging.AuthorizationStatus.AUTHORIZED ||
                            status === messaging.AuthorizationStatus.PROVISIONAL;
                    }

                    set({ hasPermission });
                    return hasPermission;
                } catch (e) {
                    console.error('Permission request failed:', e);
                    return false;
                }
            },

            getFCMToken: async () => {
                try {
                    const token = await messaging().getToken();
                    set({ fcmToken: token });
                    return token;
                } catch (e) {
                    console.error('FCM token error:', e);
                    return null;
                }
            },

            setupNotificationListeners: async () => {
                messaging().onMessage(async message => {
                    console.log('Notification received');
                    get().addNotification(message);
                });

                messaging().onNotificationOpenedApp(message => {
                    console.log('Notification opened app',);
                    get().handleNotificationPress(message);
                });

                const initialNotification = await messaging().getInitialNotification();
                if (initialNotification) {
                    console.log('Initial notification:');
                    get().handleNotificationPress(initialNotification);
                }

                messaging().onTokenRefresh(token => {
                    set({ fcmToken: token });
                });
            },

            addNotification: (remoteMessage) => {
                const newNotification = createNotification(remoteMessage);
                const notifications = [newNotification, ...get().notifications];

                set({
                    notifications,
                    unreadCount: notifications.filter(n => !n.read).length,
                });
            },

            markAsRead: (id) => {
                const notifications = get().notifications.map(n =>
                    n.id === id ? { ...n, read: true } : n
                );
                set({
                    notifications,
                    unreadCount: notifications.filter(n => !n.read).length,
                });
            },

            markAllAsRead: () => {
                const notifications = get().notifications.map(n => ({ ...n, read: true }));
                set({ notifications, unreadCount: 0 });
            },

            deleteNotification: (id) => {
                const notifications = get().notifications.filter(n => n.id !== id);
                set({
                    notifications,
                    unreadCount: notifications.filter(n => !n.read).length,
                });
            },

            clearAllNotifications: () => {
                set({ notifications: [], unreadCount: 0 });
            },

            handleNotificationPress: (message) => {
                const { navigate } = useTypedNavigation()

                switch (message?.data?.type) {
                    case 'message':
                        console.log('Navigate to messages');
                        break;
                    case 'order':
                        console.log('Navigate to orders');
                        break;
                    default:
                        // navigate('Notifications')
                }
            },

            refreshNotifications: () => {
                set({loading: true});
                const notifications = get().notifications;
                set({
                    unreadCount: notifications.filter(n => !n.read).length,
                    loading: false
                });
            },

            addMockNotification: () => {
                get().addNotification({
                    notification: {
                        title: 'Mock',
                        body: 'This is a test notification',
                    },
                    data: {
                        type: 'test',
                    },
                });
            },

            getUnreadNotifications: () => get().notifications.filter(n => !n.read),
            getNotificationsByType: (type) => get().notifications.filter(n => n.type === type),
            getNotificationById: (id) => get().notifications.find(n => n.id === id) || null,

            updateFCMToken: async () => {
                try {
                    const newToken = await messaging().getToken();
                    set({ fcmToken: newToken });
                    return newToken;
                } catch (e) {
                    console.error('FCM token update error:', e);
                    return null;
                }
            },

            clearStorage: () => {
                mmkvStorage.clearAll();
                set({
                    notifications: [],
                    fcmToken: null,
                    hasPermission: false,
                    isInitialized: false,
                    unreadCount: 0,
                    loading: false,
                });
            },
        }),
        {
            name: 'notification-store',
            storage: createJSONStorage(() => mmkvStorage),
            partialize: (state) => ({
                notifications: state.notifications,
                fcmToken: state.fcmToken,
                hasPermission: state.hasPermission,
            }),
        }
    )
);
