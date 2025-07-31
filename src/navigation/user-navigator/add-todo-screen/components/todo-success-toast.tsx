import React, { FC } from 'react';
import {Toast, ToastDescription, ToastTitle} from "@/components/ui/toast";

interface TodoSuccessToastProps {
    uniqueToastId: string
}

const TodoSuccessToast: FC<TodoSuccessToastProps> = ({ uniqueToastId }) => {
  return (
      <Toast nativeID={uniqueToastId} action="muted" variant="solid">
          <ToastTitle>Todo saved</ToastTitle>
          <ToastDescription>
              Your todo has been saved
          </ToastDescription>
      </Toast>
  );
};

export default TodoSuccessToast;
