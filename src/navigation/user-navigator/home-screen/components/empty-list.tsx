import React, {FC} from 'react';
import {View, Text} from 'react-native';
import {CheckCircle2} from "lucide-react-native";
import {VStack} from "@/components/ui/vstack";

interface EmptyListProps {

}

const EmptyList: FC<EmptyListProps> = ({}) => {
    return (
        <VStack className="flex-1 justify-center items-center mt-20" space="md">
            <CheckCircle2 size={48} className="text-typography-300"/>
            <VStack space="xs" className="items-center">
                <Text className="text-typography-600 font-medium">
                    No todos yet
                </Text>
                <Text className="text-typography-400 text-center">
                    Start by adding your first todo item
                </Text>
            </VStack>
        </VStack>
    );
};

export default EmptyList;
