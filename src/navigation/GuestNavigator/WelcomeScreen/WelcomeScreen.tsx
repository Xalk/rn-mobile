import {FC, useState} from "react";
import {View} from "react-native";
import {Button, ButtonSpinner, ButtonText} from "@/components/ui/button";
import {Toast, ToastDescription, ToastTitle, useToast} from "@/components/ui/toast";

const WelcomeScreen: FC = () => {
    const toast = useToast()
    const [toastId, setToastId] = useState('')
    const handleToast = () => {
        if (!toast.isActive(toastId)) {
            showNewToast()
        }
    }
    const showNewToast = () => {
        const newId = Math.random()
        setToastId(newId.toString())
        toast.show({
            id: newId.toString(),
            placement: "top",
            duration: 3000,
            render: ({id}) => {
                const uniqueToastId = "toast-" + id
                return (
                    <Toast nativeID={uniqueToastId} action="muted" variant="solid">
                        <ToastTitle>Hello!</ToastTitle>
                        <ToastDescription>
                            This is a customized toast message.
                        </ToastDescription>
                    </Toast>
                )
            },
        })
    }
    return (
        <Button onPress={handleToast}>
            <ButtonText>Press Me</ButtonText>
        </Button>
    )
}

export default WelcomeScreen
