import React, { FC } from 'react';
import { View } from 'react-native';
import DefaultLayout from "@/components/layouts/default-layout";
import {Heading} from "@/components/ui/heading";
import {VStack} from "@/components/ui/vstack";
import {Button, ButtonText} from "@/components/ui/button";
import {useAuthStore} from "@/store/auth/auth-store";

interface HomeScreenProps {

}

const HomeScreen: FC<HomeScreenProps> = ({  }) => {
  const {logout} = useAuthStore();
  const handleLogout = () => {
    logout();
  }

  return (
    <DefaultLayout className='px-7'>
      <VStack className='flex-1 justify-between'>
        <Heading>Home</Heading>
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
