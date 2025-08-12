import React, {FC} from 'react';
import {View, Text} from 'react-native';
import {Button, ButtonText} from "@/components/ui/button";
import DefaultLayout from "@/components/layouts/default-layout";
import {useAuthStore} from "@/store/auth/auth-store";
import {VStack} from "@/components/ui/vstack";
import {useTypedNavigation} from "@/hooks/use-typed-navigation";

interface ProfileScreenProps {

}

const ProfileScreen: FC<ProfileScreenProps> = ({}) => {
    const {navigate} = useTypedNavigation()
    const {logout} = useAuthStore();

    const handleLogout = () => {
        logout();
    }

    const handleGoToNotifications = () => {
        navigate('Notifications')
    }

    return (
        <DefaultLayout>
            <DefaultLayout.Header title='Profile'/>
            <VStack className='flex-1 justify-between px-4'>
                <VStack>
                    <Text>Profile Screen</Text>
                    <Button onPress={handleGoToNotifications}>
                        <ButtonText>
                            Go To Notifications
                        </ButtonText>
                    </Button>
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
