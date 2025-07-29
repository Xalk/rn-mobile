import React, {FC} from "react";
import {Button, ButtonText} from "@/components/ui/button";
import {VStack} from "@/components/ui/vstack";
import {Heading} from "@/components/ui/heading";
import {Image} from "@/components/ui/image";
import DefaultLayout from "@/components/layouts/default-layout";
import {useTypedNavigation} from "@/hooks/use-typed-navigation";

const WelcomeScreen: FC = () => {
    const {navigate} = useTypedNavigation()

    const handleGoToLogin = () => {
        navigate('SignIn')
    };

    return (
        <DefaultLayout className='px-7'>

            {/* Header */}
            <VStack space="lg">
                <Heading size="3xl" className='text-center'>
                    TodoApp
                </Heading>
                <Image
                    className="w-full h-64 object-cover"
                    source={{
                        uri: "https://gluestack.github.io/public-blog-video-assets/mountains.png",
                    }}
                    alt="image"
                />
                <Button onPress={handleGoToLogin}>
                    <ButtonText>
                        Go To Login
                    </ButtonText>
                </Button>
            </VStack>
        </DefaultLayout>
    );
};

export default WelcomeScreen;
