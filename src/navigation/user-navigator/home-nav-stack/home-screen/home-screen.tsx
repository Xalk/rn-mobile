import React, {FC} from 'react';
import {FlatList} from 'react-native';
import DefaultLayout from "@/components/layouts/default-layout";
import {VStack} from "@/components/ui/vstack";
import {HStack} from "@/components/ui/hstack";
import {Button, ButtonIcon, ButtonText} from "@/components/ui/button";
import {Text} from "@/components/ui/text";
import {Heading} from "@/components/ui/heading";
import {Box} from "@/components/ui/box";
import {useTypedNavigation} from "@/hooks/use-typed-navigation";
import {useTodoQuery} from "@/store/todo/hooks/use-todo-query";
import {Circle, Plus} from "lucide-react-native";
import TodoCard from "./components/todo-card";
import EmptyList from "./components/empty-list";
import {useDeleteTodoMutation} from "@/store/todo/hooks/use-delete-todo-mutation";
import {useEditTodoMutation} from "@/store/todo/hooks/use-edit-todo-mutation";
import {ITodo} from "@/api/todo.service";
import {useGlobalToast} from "@/hooks/use-global-toast";

const HomeScreen = () => {

    const {data: todos, isError, isPending, error} = useTodoQuery()
    const {mutate: deleteTodo} = useDeleteTodoMutation()
    const {mutate: editTodo} = useEditTodoMutation()

    const {navigate} = useTypedNavigation();
    const toast = useGlobalToast();

    const handleAddTodoClick = () => {
        navigate('AddTodo')
    }

    const handleDeleteTodoClick = (id: number) => {
        deleteTodo(id, {
            onError: (error) => {
                toast.error(error.message);
            },
            onSuccess: () => {
                toast.success('Todo deleted successfully');
            }
        })
    }

    const handleCompleteTodoClick = (todo: ITodo) => {
        editTodo({id: todo.id, completed: !todo.completed})
    }

    const handleEditTodoClick = (todo: ITodo) => {
        navigate('EditTodo', {todoId: todo.id})
    }

    if (isPending) {
        return (
            <DefaultLayout>
                <VStack className="flex-1 justify-center items-center" space="md">
                    <Circle className="animate-spin text-primary-500" size={32}/>
                    <Text className="text-typography-500">Loading your todos...</Text>
                </VStack>
            </DefaultLayout>
        )
    }

    if (isError) {
        return (
            <DefaultLayout>
                <VStack className="flex-1 justify-center items-center" space="md">
                    <Text className="text-error-500 text-center">
                        Something went wrong loading your todos
                    </Text>
                    <Text className="text-typography-400 text-sm text-center">
                        {error?.message}
                    </Text>
                </VStack>
            </DefaultLayout>
        )
    }

    const completedTodos = todos?.filter(todo => todo.completed) || [];
    const pendingTodos = todos?.filter(todo => !todo.completed) || [];

    return (
        <DefaultLayout>
            <VStack className="flex-1" space="lg">
                {/* Header Section */}
                <Box className="px-4 pt-2">
                    <VStack space="xs">
                        <Heading size="2xl" className="text-typography-900">
                            My Todos
                        </Heading>
                        <HStack className="items-center" space="md">
                            <Text className="text-typography-500">
                                {pendingTodos.length} pending
                            </Text>
                            <Text className="text-typography-300">•</Text>
                            <Text className="text-typography-500">
                                {completedTodos.length} completed
                            </Text>
                        </HStack>
                    </VStack>
                </Box>

                {/* Add Todo Button */}
                <Box className="px-4">
                    <Button
                        onPress={handleAddTodoClick}
                        className="bg-primary-600 rounded-xl"
                        size="lg"
                    >
                        <ButtonIcon as={Plus} className="mr-2"/>
                        <ButtonText className="font-semibold">
                            Add New Todo
                        </ButtonText>
                    </Button>
                </Box>

                {/* Todos List */}
                <FlatList
                    data={todos}
                    renderItem={({item}) => <TodoCard todo={item} onDelete={handleDeleteTodoClick}
                                                      onToggleComplete={handleCompleteTodoClick} onEdit={handleEditTodoClick}/>}
                    keyExtractor={(item) => item.id.toString()}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{flexGrow: 1, paddingBottom: 20}}
                    ListEmptyComponent={EmptyList}
                />
            </VStack>
        </DefaultLayout>
    );
};

export default HomeScreen;
