import React, {useEffect, useState} from 'react';
import DefaultLayout from "@/components/layouts/default-layout";
import {VStack} from "@/components/ui/vstack";
import {Button, ButtonIcon, ButtonSpinner, ButtonText} from "@/components/ui/button";
import {Input, InputField} from "@/components/ui/input";
import {FormControl, FormControlLabel, FormControlLabelText} from "@/components/ui/form-control";
import {useTypedNavigation} from "@/hooks/use-typed-navigation";
import {Plus} from "lucide-react-native";
import {useToast} from "@/components/ui/toast";
import TodoSuccessToast from "@/navigation/user-navigator/home-nav-stack/add-todo-screen/components/todo-success-toast";
import {useEditTodoMutation} from "@/store/todo/hooks/use-edit-todo-mutation";
import {useGetByIdTodoQuery} from "@/store/todo/hooks/use-get-by-id-todo-query";
import {useTypedRoute} from "@/hooks/use-typed-route";
import TodoErrorToast from "@/navigation/user-navigator/home-nav-stack/edit-todo-screen/todo-error-toast";

const EditTodoScreen = () => {
    const {params: {todoId}} = useTypedRoute<'EditTodo'>();

    const [title, setTitle] = useState('');

    const {navigate, goBack} = useTypedNavigation();
    const toast = useToast();

    // Fetch the todo by ID
    const {data: todo, isLoading: isFetching, error} = useGetByIdTodoQuery(todoId);
    const {mutateAsync: editTodo, isPending: isUpdating} = useEditTodoMutation();

    // Update local state when todo data is loaded
    useEffect(() => {
        if (todo) {
            setTitle(todo.title);
        }
    }, [todo]);

    const handleSaveTodo = async () => {
        if (!title.trim() || !todo) return;

        try {
            const updatedTodo = {
                ...todo,
                title: title.trim(),
            };

            await editTodo(updatedTodo);

            toast.show({
                id: Math.random().toString(36).substring(2, 9),
                placement: "top",
                duration: 3000,
                render: ({id}) => <TodoSuccessToast uniqueToastId={id}/>,
            });

            goBack();
        } catch (error) {
            console.log(error);
            toast.show({
                id: Math.random().toString(36).substring(2, 9),
                placement: "top",
                duration: 3000,
                render: ({id}) => <TodoErrorToast uniqueToastId={id}/>,
            });
        }
    };

    // Loading state
    if (isFetching) {
        return (
            <DefaultLayout>
                <DefaultLayout.Header title='Edit Todo'/>
                <VStack className="flex-1 justify-center items-center">
                    <ButtonSpinner/>
                </VStack>
            </DefaultLayout>
        );
    }

    // Error state
    if (error) {
        return (
            <DefaultLayout>
                <DefaultLayout.Header title='Edit Todo'/>
                <VStack className="flex-1 justify-center items-center px-4">
                    <ButtonText className="text-red-500 text-center mb-4">
                        Failed to load todo. Please try again.
                    </ButtonText>
                    <Button onPress={goBack} variant="outline">
                        <ButtonText>Go Back</ButtonText>
                    </Button>
                </VStack>
            </DefaultLayout>
        );
    }

    // Todo not found
    if (!todo) {
        return (
            <DefaultLayout>
                <DefaultLayout.Header title='Edit Todo'/>
                <VStack className="flex-1 justify-center items-center px-4">
                    <ButtonText className="text-center mb-4">
                        Todo not found.
                    </ButtonText>
                    <Button onPress={goBack} variant="outline">
                        <ButtonText>Go Back</ButtonText>
                    </Button>
                </VStack>
            </DefaultLayout>
        );
    }

    return (
        <DefaultLayout className=''>
            <DefaultLayout.Header
                title='Edit Todo'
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
                                returnKeyType="done"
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
                        isDisabled={!title.trim() || isUpdating || !todo}
                    >
                        {isUpdating ? (
                            <ButtonSpinner/>
                        ) : (
                            <ButtonIcon as={Plus} className="mr-2"/>
                        )}
                        <ButtonText className="font-semibold">
                            {isUpdating ? 'Updating Todo...' : 'Update Todo'} {/* Changed text */}
                        </ButtonText>
                    </Button>

                    <Button
                        variant="outline"
                        onPress={goBack}
                        className="rounded-xl"
                        size="lg"
                        isDisabled={isUpdating}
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

export default EditTodoScreen;
