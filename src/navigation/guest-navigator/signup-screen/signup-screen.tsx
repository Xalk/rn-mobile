import React, {FC, useState} from "react";
import {Button, ButtonText} from "@/components/ui/button";
import {Input, InputField} from "@/components/ui/input";
import {Text} from "@/components/ui/text";
import {VStack} from "@/components/ui/vstack";
import {HStack} from "@/components/ui/hstack";
import {Heading} from "@/components/ui/heading";
import {Image} from "@/components/ui/image";
import DefaultLayout from "@/components/layouts/default-layout";
import {useTypedNavigation} from "@/hooks/use-typed-navigation";

const SignUpScreen: FC = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [name, setName] = useState("");

    const {reset} = useTypedNavigation()

    const handleSubmit = () => {
    };

    const toggleMode = () => {
        reset({
            index: 1,
            routes: [{name: 'Welcome'}, {name: 'SignIn'}]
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
                        {"Create your account"}
                    </Text>
                </VStack>

                {/* Form */}
                <VStack space="md">
                    <Input variant="outline" size="lg">
                        <InputField
                            placeholder="Full Name"
                            value={name}
                            onChangeText={setName}
                            autoCapitalize="words"
                        />
                    </Input>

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


                    <Input variant="outline" size="lg">
                        <InputField
                            placeholder="Confirm Password"
                            value={confirmPassword}
                            onChangeText={setConfirmPassword}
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
                    <ButtonText>
                        {"Create Account"}
                    </ButtonText>
                </Button>

                {/* Toggle Sign In/Sign Up */}
                <HStack space="xs" className='items-center self-center'>
                    <Text size="sm">
                        {"Already have an account?"}
                    </Text>
                    <Button variant="link" size="sm" onPress={toggleMode}>
                        <ButtonText>
                            {"Sign In"}
                        </ButtonText>
                    </Button>
                </HStack>

            </VStack>
        </DefaultLayout>
    );
};

export default SignUpScreen;
