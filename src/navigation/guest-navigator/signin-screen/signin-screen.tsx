import React, {FC, useState} from "react";
import {Button, ButtonSpinner, ButtonText} from "@/components/ui/button";
import {Input, InputField} from "@/components/ui/input";
import {Text} from "@/components/ui/text";
import {VStack} from "@/components/ui/vstack";
import {HStack} from "@/components/ui/hstack";
import {Heading} from "@/components/ui/heading";
import {Image} from "@/components/ui/image";
import DefaultLayout from "@/components/layouts/default-layout";
import {useAuthMutations} from "@/store/auth/hooks/use-auth-mutations";
import {useTypedNavigation} from "@/hooks/use-typed-navigation";

const SignInScreen: FC = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const {reset} = useTypedNavigation()
    const {signIn, isLoading} = useAuthMutations()

    const handleSubmit = () => {
        signIn({email, password})
    };

    const toggleMode = () => {
        reset({
            index: 1,
            routes: [{name: 'Welcome'}, {name: 'SignUp'}]
        })
    };

    return (
        <DefaultLayout>
            <VStack space="lg" className='px-4'>
                {/* Header */}
                <VStack space="sm">
                    <Heading size="3xl" className='text-center'>
                        TodoApp
                    </Heading>
                    <Image
                        className="w-full h-44 object-cover"
                        source={{
                            uri: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
                        }}
                        alt="image"
                    />
                    <Text size="lg">
                        {"Welcome back!"}
                    </Text>
                </VStack>

                {/* Form */}
                <VStack space="md">
                    <Input variant="outline" size="lg">
                        <InputField
                            placeholder="Email"
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                    </Input>

                    <Input variant="outline" size="lg">
                        <InputField
                            placeholder="Password"
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry
                        />
                    </Input>
                </VStack>

                {/* Submit Button */}
                <Button
                    size="lg"
                    variant="solid"
                    action="primary"
                    onPress={handleSubmit}
                >
                    {
                        isLoading ?
                            <ButtonSpinner color='#fff'/> : (
                                <ButtonText>
                                    {"Sign In"}
                                </ButtonText>
                            )
                    }
                </Button>

                {/* Toggle Sign In/Sign Up */}
                <HStack space="xs" className='items-center self-center'>
                    <Text size="sm">
                        {"Don't have an account?"}
                    </Text>
                    <Button variant="link" size="sm" onPress={toggleMode}>
                        <ButtonText>
                            {"Sign Up"}
                        </ButtonText>
                    </Button>
                </HStack>
                <Button variant="link" size="sm">
                    <ButtonText>
                        Forgot Password?
                    </ButtonText>
                </Button>
            </VStack>
        </DefaultLayout>
    );
};

export default SignInScreen;
