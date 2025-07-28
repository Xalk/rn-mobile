import React, {FC, useState} from "react";
import {Button, ButtonText} from "@/components/ui/button";
import {Input, InputField} from "@/components/ui/input";
import {Text} from "@/components/ui/text";
import {VStack} from "@/components/ui/vstack";
import {HStack} from "@/components/ui/hstack";
import {Heading} from "@/components/ui/heading";
import {Image} from "@/components/ui/image";
import DefaultLayout from "@/components/layouts/default-layout";

const WelcomeScreen: FC = () => {
    const [isSignUp, setIsSignUp] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [name, setName] = useState("");

    const handleSubmit = () => {
        if (isSignUp) {
            // Handle sign up logic
            console.log("Sign up:", {name, email, password, confirmPassword});
        } else {
            // Handle sign in logic
            console.log("Sign in:", {email, password});
        }
    };

    const toggleMode = () => {
        setIsSignUp(!isSignUp);
        // Clear form when switching
        setEmail("");
        setPassword("");
        setConfirmPassword("");
        setName("");
    };

    return (
        <DefaultLayout className='px-7'>
            <VStack space="lg">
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
                        {isSignUp ? "Create your account" : "Welcome back!"}
                    </Text>
                </VStack>

                {/* Form */}
                <VStack space="md">
                    {isSignUp && (
                        <Input variant="outline" size="lg">
                            <InputField
                                placeholder="Full Name"
                                value={name}
                                onChangeText={setName}
                                autoCapitalize="words"
                            />
                        </Input>
                    )}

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

                    {isSignUp && (
                        <Input variant="outline" size="lg">
                            <InputField
                                placeholder="Confirm Password"
                                value={confirmPassword}
                                onChangeText={setConfirmPassword}
                                secureTextEntry
                            />
                        </Input>
                    )}
                </VStack>

                {/* Submit Button */}
                <Button
                    size="lg"
                    variant="solid"
                    action="primary"
                    onPress={handleSubmit}
                >
                    <ButtonText>
                        {isSignUp ? "Create Account" : "Sign In"}
                    </ButtonText>
                </Button>

                {/* Toggle Sign In/Sign Up */}
                <HStack space="xs" className='items-center self-center'>
                    <Text size="sm">
                        {isSignUp ? "Already have an account?" : "Don't have an account?"}
                    </Text>
                    <Button variant="link" size="sm" onPress={toggleMode}>
                        <ButtonText>
                            {isSignUp ? "Sign In" : "Sign Up"}
                        </ButtonText>
                    </Button>
                </HStack>

                {/* Forgot Password (only on sign in) */}
                {!isSignUp && (
                    <Button variant="link" size="sm">
                        <ButtonText>
                            Forgot Password?
                        </ButtonText>
                    </Button>
                )}
            </VStack>
        </DefaultLayout>
    );
};

export default WelcomeScreen;
