import React, {FC} from "react";
import {Toast, ToastDescription, ToastTitle} from "@/components/ui/toast";
import {HStack} from "@/components/ui/hstack";
import Icon from "@/components/ui/icon";
import {VStack} from "@/components/ui/vstack";

interface TodoErrorToastProps {
    uniqueToastId: string
}

const TodoErrorToast: FC<TodoErrorToastProps> = ({ uniqueToastId }) => {
    return (
        <Toast
            action="error"
            variant="outline"
            nativeID={uniqueToastId}
            className="p-4 gap-6 border-error-500 w-full shadow-hard-5 max-w-[443px] flex-row justify-between"
        >
            <HStack space="md">
                <Icon name='Info' color='red' />
                <VStack space="xs">
                    <ToastTitle className="font-semibold text-error-500">
                        Error!
                    </ToastTitle>
                    <ToastDescription size="sm">
                        Something went wrong.
                    </ToastDescription>
                </VStack>
            </HStack>
        </Toast>
    );
};

export default TodoErrorToast;
