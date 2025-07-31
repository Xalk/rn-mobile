import React, {FC, useState} from 'react';
import DefaultLayout from "@/components/layouts/default-layout";
import {VStack} from "@/components/ui/vstack";
import {Button, ButtonIcon, ButtonText} from "@/components/ui/button";
import {Input, InputField} from "@/components/ui/input";
import {FormControl, FormControlLabel, FormControlLabelText} from "@/components/ui/form-control";
import {useTypedNavigation} from "@/hooks/use-typed-navigation";
import {Plus} from "lucide-react-native";
import {Toast, ToastDescription, ToastTitle, useToast} from "@/components/ui/toast";

interface AddTodoScreenProps {

}

const AddTodoScreen: FC<AddTodoScreenProps> = ({}) => {
    const [title, setTitle] = useState('');

    const [isLoading, setIsLoading] = useState(false);

    const {navigate, goBack} = useTypedNavigation();
    const toast = useToast();

    const handleSaveTodo = async () => {
        if (!title.trim()) return;

        setIsLoading(true);

        try {
            // TODO: Add your save todo logic here
            const newTodo = {
                title: title.trim(),
                completed: false,
            };

            console.log('Saving todo:', newTodo);

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            toast.show({
                id: Math.random().toString(36).substring(2, 9),
                placement: "top",
                duration: 3000,
                render: ({ id }) => {
                    const uniqueToastId = "toast-" + id
                    return (
                        <Toast nativeID={uniqueToastId} action="muted" variant="solid">
                            <ToastTitle>Todo saved</ToastTitle>
                            <ToastDescription>
                                Your todo has been saved
                            </ToastDescription>
                        </Toast>
                    )
                },
            });
            // Navigate back on success
            goBack();
        } catch (error) {
            console.error('Error saving todo:', error);
        } finally {
            setIsLoading(false);
        }
    };
    return (
        <DefaultLayout className=''>
            <DefaultLayout.Header
                title='Add Todo'
            />

            <VStack className="flex-1 px-4 py-6" space="lg">
                {/* Main Form */}
                <VStack space="md">
                    {/* Title Input */}
                    <FormControl>
                        <FormControlLabel>
                            <FormControlLabelText className="text-typography-700 font-medium">
                                Todo Title *
                            </FormControlLabelText>
                        </FormControlLabel>
                        <Input className="mt-2">
                            <InputField
                                placeholder="What needs to be done?"
                                value={title}
                                onChangeText={setTitle}
                                autoFocus
                                returnKeyType="next"
                            />
                        </Input>
                    </FormControl>
                </VStack>

                {/* Action Buttons */}
                <VStack className="mt-auto" space="sm">
                    <Button
                        onPress={handleSaveTodo}
                        className="bg-primary-600 rounded-xl"
                        size="lg"
                        isDisabled={!title.trim() || isLoading}
                    >
                        <ButtonIcon as={Plus} className="mr-2"/>
                        <ButtonText className="font-semibold">
                            {isLoading ? 'Creating Todo...' : 'Create Todo'}
                        </ButtonText>
                    </Button>

                    <Button
                        variant="outline"
                        onPress={goBack}
                        className="rounded-xl"
                        size="lg"
                        isDisabled={isLoading}
                    >
                        <ButtonText className="text-typography-700">
                            Cancel
                        </ButtonText>
                    </Button>
                </VStack>
            </VStack>
        </DefaultLayout>
    );
};

export default AddTodoScreen;
