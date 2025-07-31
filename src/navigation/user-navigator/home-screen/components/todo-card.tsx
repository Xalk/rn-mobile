import React, {FC} from 'react';
import {Text, TouchableOpacity, Alert} from 'react-native';
import {HStack} from "@/components/ui/hstack";
import {CheckCircle2, Circle, Edit3, Trash2} from "lucide-react-native";
import {Card} from "@/components/ui/card";

interface ITodo {
    id: number;
    title: string;
    completed: boolean;
    userId: number;
}

interface TodoCardProps {
    todo: ITodo;
    onToggleComplete?: (id: number) => void;
    onEdit?: (todo: ITodo) => void;
    onDelete?: (id: number) => void;
}

const TodoCard: FC<TodoCardProps> = ({
                                         todo,
                                         onToggleComplete,
                                         onEdit,
                                         onDelete
                                     }) => {
    const handleToggleComplete = () => {
        onToggleComplete?.(todo.id);
    };

    const handleEdit = () => {
        onEdit?.(todo);
    };

    const handleDelete = () => {
        Alert.alert(
            "Delete Todo",
            "Are you sure you want to delete this todo?",
            [
                {
                    text: "Cancel",
                    style: "cancel"
                },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: () => onDelete?.(todo.id)
                }
            ]
        );
    };

    return (
        <Card className="mx-4 mb-3 p-4 bg-background-50 border border-outline-100">
            <HStack className="items-center justify-between" space="md">
                <HStack className="flex-1 items-center" space="sm">
                    <TouchableOpacity onPress={handleToggleComplete}>
                        {todo.completed ? (
                            <CheckCircle2
                                size={20}
                                className="text-success-500"
                            />
                        ) : (
                            <Circle
                                size={20}
                                className="text-typography-300"
                            />
                        )}
                    </TouchableOpacity>

                    <Text
                        className={`flex-1 ${
                            todo.completed
                                ? 'text-typography-400 line-through'
                                : 'text-typography-700'
                        }`}
                        numberOfLines={2}
                    >
                        {todo.title}
                    </Text>
                </HStack>

                <HStack className="items-center" space="md">

                    <TouchableOpacity onPress={handleEdit}>
                        <Edit3
                            size={16}
                            className="text-primary-500"
                        />
                    </TouchableOpacity>

                    <TouchableOpacity onPress={handleDelete}>
                        <Trash2
                            color="#FB2C36"
                            size={16}
                            className="text-error-500"
                        />
                    </TouchableOpacity>
                </HStack>
            </HStack>
        </Card>
    );
};

export default TodoCard;
