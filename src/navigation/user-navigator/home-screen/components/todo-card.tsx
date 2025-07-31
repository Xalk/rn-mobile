import React, {FC} from 'react';
import {Text} from 'react-native';
import {HStack} from "@/components/ui/hstack";
import {Calendar, CheckCircle2, Circle} from "lucide-react-native";
import {Card} from "@/components/ui/card";
import {ITodo} from "@/api/todo.service";

interface TodoCardProps {
    todo: ITodo
}

const TodoCard: FC<TodoCardProps> = ({todo}) => {
    return (
        <Card className="mx-4 mb-3 p-4 bg-background-50 border border-outline-100">
            <HStack className="items-center justify-between" space="md">
                <HStack className="flex-1 items-center" space="sm">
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

                <Calendar
                    size={16}
                    className="text-typography-300"
                />
            </HStack>
        </Card>
    );
};

export default TodoCard;
