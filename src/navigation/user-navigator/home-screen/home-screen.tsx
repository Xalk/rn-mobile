import React, {FC} from 'react';
import {View} from 'react-native';
import DefaultLayout from "@/components/layouts/default-layout";
import {Heading} from "@/components/ui/heading";
import {VStack} from "@/components/ui/vstack";
import {Button, ButtonText} from "@/components/ui/button";
import {useAuthStore} from "@/store/auth/auth-store";
import {useMeQuery} from "@/store/auth/hooks/use-me-query";
import {Text} from "@/components/ui/text";
import {useTypedNavigation} from "@/hooks/use-typed-navigation";

interface HomeScreenProps {

}

const HomeScreen: FC<HomeScreenProps> = ({}) => {
    const {logout} = useAuthStore();
    const {data} = useMeQuery()
    const {navigate} = useTypedNavigation();

    const handleLogout = () => {
        logout();
    }

    const hadnleAddTodoClick = () => {
        navigate('AddTodo')
    }

    return (
        <DefaultLayout>
            <VStack className='flex-1 justify-between'>
                <VStack>
                    <Heading>Home</Heading>
                    <Text>Hello {data?.email}</Text>
                    <Button onPress={hadnleAddTodoClick}>
                        <ButtonText>
                            Add Todo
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

export default HomeScreen;
