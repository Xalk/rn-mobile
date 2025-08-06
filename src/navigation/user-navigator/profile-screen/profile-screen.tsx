import React, {FC} from 'react';
import {View, Text} from 'react-native';
import {Button, ButtonText} from "@/components/ui/button";
import DefaultLayout from "@/components/layouts/default-layout";
import {useAuthStore} from "@/store/auth/auth-store";
import {VStack} from "@/components/ui/vstack";

interface ProfileScreenProps {

}

const ProfileScreen: FC<ProfileScreenProps> = ({}) => {
    const {logout} = useAuthStore();

    const handleLogout = () => {
        logout();
    }

    return (
        <DefaultLayout>
            <DefaultLayout.Header title='Profile'/>
            <VStack className='flex-1 justify-between px-4'>
                <Text>Profile Screen</Text>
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
