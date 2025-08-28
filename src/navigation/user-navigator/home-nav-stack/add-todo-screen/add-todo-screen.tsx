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
import {StyleSheet} from "react-native";

import {Switch, View} from "react-native";
import MapView, {Marker, MapPressEvent} from "react-native-maps";

interface AddTodoScreenProps {}

const AddTodoScreen: FC<AddTodoScreenProps> = ({}) => {
    const [title, setTitle] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [useLocation, setUseLocation] = useState(false);
    const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);

    const {goBack} = useTypedNavigation();
    const toast = useToast();
    const {mutate: addTodo, isPending} = useAddTodoMutation();

    const handleMapPress = (event: MapPressEvent) => {
        const { latitude, longitude } = event.nativeEvent.coordinate;
        setLocation({ latitude, longitude });
    };

    const handleSaveTodo = async () => {
        if (!title.trim()) return;

        const newTodo = {
            title: title.trim(),
            completed: false,
            userId: 1,
            location: useLocation ? location : null,
        };

        addTodo(newTodo, {
            onSuccess: () => {
                toast.show({
                    id: Math.random().toString(36).substring(2, 9),
                    placement: "top",
                    duration: 3000,
                    render: ({id}) => <TodoSuccessToast uniqueToastId={id}/>,
                });
                goBack();
                setTitle("");
                setLocation(null);
                setUseLocation(false);
            },
            onError: (error) => {
                setErrorMessage(error.message);
            }
        });
    };

    return (
        <DefaultLayout>
            <DefaultLayout.Header title="Add Todo" />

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
                                returnKeyType="next"
                            />
                        </Input>
                    </FormControl>

                    {/* Error Message */}
                    {errorMessage && <Text className="text-red-500">{errorMessage}</Text>}

                    {/* Toggle Add Location */}
                    <View className="flex-row justify-between items-center mt-3">
                        <Text className="text-typography-700 font-medium">Add Location?</Text>
                        <Switch value={useLocation} onValueChange={setUseLocation} />
                    </View>

                    {/* Map Picker (only if enabled) */}
                    {useLocation && (
                        <View className="h-64 mt-3 rounded-xl overflow-hidden border border-gray-300">
                            <MapView
                                style={styles.map}
                                initialRegion={{
                                    latitude: 50.4501, // Kyiv
                                    longitude: 30.5234,
                                    latitudeDelta: 0.05,
                                    longitudeDelta: 0.05,
                                }}
                                zoomControlEnabled
                                onPress={handleMapPress}
                            >
                                {location && <Marker coordinate={location} />}
                            </MapView>
                            {location && (
                                <Text className="text-center text-typography-500 mt-2">
                                    Selected: {location.latitude.toFixed(5)}, {location.longitude.toFixed(5)}
                                </Text>
                            )}
                        </View>
                    )}
                </VStack>

                {/* Action Buttons */}
                <VStack className="mt-auto" space="sm">
                    <Button
                        onPress={handleSaveTodo}
                        className="bg-primary-600 rounded-xl"
                        size="lg"
                        isDisabled={!title.trim() || isPending}
                    >
                        {isPending ? <ButtonSpinner /> : <ButtonIcon as={Plus} className="mr-2" />}
                        <ButtonText className="font-semibold">
                            {isPending ? "Creating Todo..." : "Create Todo"}
                        </ButtonText>
                    </Button>

                    <Button
                        variant="outline"
                        onPress={goBack}
                        className="rounded-xl"
                        size="lg"
                        isDisabled={isPending}
                    >
                        <ButtonText className="text-typography-700">Cancel</ButtonText>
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

export default AddTodoScreen;
