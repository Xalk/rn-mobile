import React, {FC} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {Button, ButtonText} from "@/components/ui/button";
import DefaultLayout from "@/components/layouts/default-layout";
import {useAuthStore} from "@/store/auth/auth-store";
import {VStack} from "@/components/ui/vstack";
import {HStack} from "@/components/ui/hstack";
import {useTypedNavigation} from "@/hooks/use-typed-navigation";
import {Bell} from "lucide-react-native";
import {useNotificationStore} from "@/store/notifications/notification-store";

interface ProfileScreenProps {

}

const ProfileScreen: FC<ProfileScreenProps> = ({}) => {
    const {navigate} = useTypedNavigation()
    const {logout} = useAuthStore();
    const badgeCount = useNotificationStore(state => state.unreadCount);

    const handleLogout = () => {
        logout();
    }

    const handleGoToNotifications = () => {
        navigate('Notifications')
    }

    return (
        <DefaultLayout>
            <DefaultLayout.Header title='Profile'/>
            <VStack className='flex-1 justify-between px-4 mt-4'>
                <VStack className='space-y-4'>
                    {/* Notification Option */}
                    <TouchableOpacity
                        onPress={handleGoToNotifications}
                        className='flex-row items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200 active:bg-gray-100'
                    >
                        <HStack className='items-center gap-3'>
                            <View className='relative'>
                                <Bell
                                    size={24}
                                    color="#6B7280"
                                />
                                {badgeCount > 0 && (
                                    <View className='absolute -top-2 -right-2 bg-red-500 rounded-full min-w-5 h-5 items-center justify-center'>
                                        <Text className='text-white text-xs font-semibold'>
                                            {badgeCount > 99 ? '99+' : badgeCount}
                                        </Text>
                                    </View>
                                )}
                            </View>
                            <VStack>
                                <Text className='text-gray-900 font-medium text-base'>
                                    Notifications
                                </Text>
                                <Text className='text-gray-500 text-sm'>
                                    {badgeCount > 0 ? `${badgeCount} unread notification${badgeCount === 1 ? '' : 's'}` : 'No new notifications'}
                                </Text>
                            </VStack>
                        </HStack>
                        <View className='w-6 h-6 items-center justify-center'>
                            <Text className='text-gray-400 text-lg'>›</Text>
                        </View>
                    </TouchableOpacity>
                </VStack>

                <Button onPress={handleLogout}>
                    <ButtonText>
                        Logout
                    </ButtonText>
                </Button>
            </VStack>
        </DefaultLayout>
    );
};

export default ProfileScreen;
