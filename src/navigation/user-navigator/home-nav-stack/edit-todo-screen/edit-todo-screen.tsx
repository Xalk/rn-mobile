import React, {useEffect, useState} from 'react';
import DefaultLayout from "@/components/layouts/default-layout";
import {VStack} from "@/components/ui/vstack";
import {Button, ButtonIcon, ButtonSpinner, ButtonText} from "@/components/ui/button";
import {Input, InputField} from "@/components/ui/input";
import {FormControl, FormControlLabel, FormControlLabelText} from "@/components/ui/form-control";
import {useTypedNavigation} from "@/hooks/use-typed-navigation";
import {Plus, Copy} from "lucide-react-native";
import {useToast} from "@/components/ui/toast";
import TodoSuccessToast from "@/navigation/user-navigator/home-nav-stack/add-todo-screen/components/todo-success-toast";
import {useEditTodoMutation} from "@/store/todo/hooks/use-edit-todo-mutation";
import {useGetByIdTodoQuery} from "@/store/todo/hooks/use-get-by-id-todo-query";
import {useTypedRoute} from "@/hooks/use-typed-route";
import TodoErrorToast from "@/navigation/user-navigator/home-nav-stack/edit-todo-screen/todo-error-toast";
import MapView, {MapPressEvent, Marker} from "react-native-maps";
import {StyleSheet, View, Clipboard} from "react-native";
import {Text} from "@/components/ui/text";
import {HStack} from "@/components/ui/hstack";

const EditTodoScreen = () => {
    const {params: {todoId}} = useTypedRoute<'EditTodo'>();

    const [title, setTitle] = useState('');
    const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);

    const {navigate, goBack} = useTypedNavigation();
    const toast = useToast();

    // Fetch the todo by ID
    const {data: todo, isLoading: isFetching, error} = useGetByIdTodoQuery(todoId);
    const {mutateAsync: editTodo, isPending: isUpdating} = useEditTodoMutation();

    // Update local state when todo data is loaded
    useEffect(() => {
        if (todo) {
            setTitle(todo.title);
            setLocation(todo.location);
        }
    }, [todo]);

    const handleMapPress = (event: MapPressEvent) => {
        const {latitude, longitude} = event.nativeEvent.coordinate;
        setLocation({latitude, longitude});
    };

    const handleSaveTodo = async () => {
        if (!title.trim() || !todo) return;

        try {
            const updatedTodo = {
                ...todo,
                title: title.trim(),
                location,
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

    // Generate deep link URL
    const generateDeepLink = () => {
        return `khamobile://todo/${todoId}`;
    };

    // Copy deep link to clipboard
    const handleCopyLink = async () => {
        try {
            const deepLink = generateDeepLink();
            await Clipboard.setString(deepLink);

            toast.show({
                id: Math.random().toString(36).substring(2, 9),
                placement: "top",
                duration: 2000,
                render: ({id}) => (
                    <View className="bg-green-500 p-3 rounded-lg">
                        <Text className="text-white">Link copied to clipboard!</Text>
                    </View>
                ),
            });
        } catch (error) {
            console.error('Error copying to clipboard:', error);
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
                customRight={
                    <Button
                        onPress={handleCopyLink}
                        size="sm"
                        className="p-2"
                        variant="outline"
                        action="secondary"
                    >
                        <ButtonIcon as={Copy} size="md" className="text-typography-600"/>
                    </Button>
                }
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
                                returnKeyType="done"
                            />
                        </Input>
                    </FormControl>

                    {
                        todo.location && (
                            <View className="h-64 mt-3 rounded-xl overflow-hidden border border-gray-300">
                                <MapView
                                    style={styles.map}
                                    initialRegion={{
                                        latitude: todo.location.latitude,
                                        longitude: todo.location.longitude,
                                        latitudeDelta: 0.001,
                                        longitudeDelta: 0.001,
                                    }}
                                    zoomControlEnabled
                                    onPress={handleMapPress}
                                >
                                    {location && <Marker coordinate={location}/>}
                                </MapView>
                                {location && (
                                    <Text className="text-center text-typography-500 mt-2">
                                        Selected: {location.latitude.toFixed(5)}, {location.longitude.toFixed(5)}
                                    </Text>
                                )}
                            </View>
                        )
                    }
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
                            {isUpdating ? 'Updating Todo...' : 'Update Todo'}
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

const styles = StyleSheet.create({
    map: {
        ...StyleSheet.absoluteFillObject,
    },
});

export default EditTodoScreen;
