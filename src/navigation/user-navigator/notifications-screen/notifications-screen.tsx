import React, {FC, useEffect, useState} from 'react';
import {View, Text, TouchableOpacity, FlatList, RefreshControl} from 'react-native';
import {useNotificationStore, Notification} from "@/store/notifications/notification-store";
import DefaultLayout from "@/components/layouts/default-layout";
import {VStack} from "@/components/ui/vstack";
import {formatTime} from "@/utils/format-notif-time";

interface NotificationsScreenProps {

}

const NotificationsScreen: FC<NotificationsScreenProps> = ({  }) => {

    const {notifications, markAsRead, refreshNotifications, loading, markAllAsRead, unreadCount} = useNotificationStore()

    const renderNotification = ({ item }: { item: Notification }) => (
        <TouchableOpacity
            className={`
                bg-white mx-4 mb-3 p-4 border border-gray-100
                ${!item.read ? 'border-l-4 border-l-blue-500 bg-blue-50/30' : ''}
                
            `}
            onPress={() => markAsRead(item.id)}
            activeOpacity={0.7}
            style={{ borderRadius: 12 }}
        >
            <View className="flex-row justify-between items-start mb-2">
                <Text className={`
                    flex-1 text-base font-semibold pr-2
                    ${!item.read ? 'text-gray-900' : 'text-gray-700'}
                `}>
                    {item.title}
                </Text>
                {!item.read && (
                    <View className="w-2 h-2 bg-blue-500 rounded-full mt-1" />
                )}
            </View>

            <Text className={`
                text-sm mb-3 leading-5
                ${!item.read ? 'text-gray-700' : 'text-gray-500'}
            `}>
                {item.body}
            </Text>

            <Text className="text-xs text-gray-400 font-medium">
                {formatTime(item.timestamp)}
            </Text>
        </TouchableOpacity>
    );

    const EmptyState = () => (
        <View className="flex-1 justify-center items-center px-8 py-20">
            <View className="w-16 h-16 bg-gray-100 rounded-full items-center justify-center mb-4">
                <Text className="text-2xl">🔔</Text>
            </View>
            <Text className="text-lg font-medium text-gray-900 mb-2">
                No notifications yet
            </Text>
            <Text className="text-sm text-gray-500 text-center leading-5">
                When you have new notifications, they'll appear here
            </Text>
        </View>
    );

    return (
        <DefaultLayout>
            <DefaultLayout.Header title='Notifications'/>

            {/* Header with Mark All Read button */}
            {notifications.length > 0 && (
                <View className="flex-row justify-between items-center px-4 py-3 bg-gray-50/50">
                    <Text className="text-sm text-gray-600">
                        {unreadCount > 0 ? `${unreadCount} unread` : 'All caught up!'}
                    </Text>
                    {unreadCount > 0 && (
                        <TouchableOpacity
                            onPress={markAllAsRead}
                            className="bg-blue-500 px-4 py-2 rounded-full"
                            activeOpacity={0.8}
                        >
                            <Text className="text-white text-xs font-medium">
                                Mark all read
                            </Text>
                        </TouchableOpacity>
                    )}
                </View>
            )}

            <View className="flex-1 bg-gray-50/30">
                <FlatList
                    data={notifications}
                    renderItem={renderNotification}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={{ paddingTop: 16, paddingBottom: 20 }}
                    showsVerticalScrollIndicator={false}
                    refreshControl={
                        <RefreshControl
                            refreshing={loading}
                            onRefresh={refreshNotifications}
                            tintColor="#3B82F6"
                            colors={["#3B82F6"]}
                        />
                    }
                    ListEmptyComponent={<EmptyState />}
                />
            </View>
        </DefaultLayout>
    );
};

export default NotificationsScreen;
