import React, {FC, useState} from 'react';
import DefaultLayout from "@/components/layouts/default-layout";
import {VStack} from "@/components/ui/vstack";
import {Button, ButtonIcon, ButtonSpinner, ButtonText} from "@/components/ui/button";
import {Text} from "@/components/ui/text";
import {Input, InputField} from "@/components/ui/input";
import {FormControl, FormControlLabel, FormControlLabelText} from "@/components/ui/form-control";
import {useTypedNavigation} from "@/hooks/use-typed-navigation";
import {Plus} from "lucide-react-native";
import {useAddTodoMutation} from "@/store/todo/hooks/use-add-todo-mutation";
import TodoSuccessToast from "./components/todo-success-toast";
import {useToast} from "@/components/ui/toast";

interface AddTodoScreenProps {

}

const AddTodoScreen: FC<AddTodoScreenProps> = ({}) => {
    const [title, setTitle] = useState('');

    const {goBack} = useTypedNavigation();
    const toast = useToast()
    const {mutate: addTodo, isPending} = useAddTodoMutation()

    const [errorMessage, setErrorMessage] = useState('');

    const handleSaveTodo = async () => {
        if (!title.trim()) return;


        const newTodo = {
            title: title.trim(),
            completed: false,
            userId: 1
        };

        addTodo(newTodo, {
            onSuccess: () => {
                toast.show({
                    id: Math.random().toString(36).substring(2, 9),
                    placement: "top",
                    duration: 3000,
                    render: ({id}) => <TodoSuccessToast uniqueToastId={id}/>,
                })
                goBack();
                setTitle('');
            },
            onError: (error) => {
                setErrorMessage(error.message);
            }
        });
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
                    {/* Error Message */}
                    {errorMessage && <Text className="text-red-500">{errorMessage}</Text>}
                </VStack>

                {/* Action Buttons */}
                <VStack className="mt-auto" space="sm">
                    <Button
                        onPress={handleSaveTodo}
                        className="bg-primary-600 rounded-xl"
                        size="lg"
                        isDisabled={!title.trim() || isPending}
                    >
                        {
                            isPending ? <ButtonSpinner/> : <ButtonIcon as={Plus} className="mr-2"/>
                        }
                        <ButtonText className="font-semibold">
                            {isPending ? 'Creating Todo...' : 'Create Todo'}
                        </ButtonText>
                    </Button>

                    <Button
                        variant="outline"
                        onPress={goBack}
                        className="rounded-xl"
                        size="lg"
                        isDisabled={isPending}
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
