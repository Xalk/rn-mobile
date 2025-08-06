import { Button, ButtonText } from "@/components/ui/button";
import { HStack } from "@/components/ui/hstack";
import { useToast, Toast, ToastTitle, ToastDescription } from "@/components/ui/toast";
import { VStack } from "@/components/ui/vstack";
import React from "react";
import Icon from "@/components/ui/icon";
import { Pressable } from "@/components/ui/pressable";

// Type definitions
type ToastVariant = 'error' | 'success' | 'info';

interface ToastOptions {
    placement?: "top" | "top right" | "top left" | "bottom" | "bottom left" | "bottom right";
    duration?: number;
    showRetry?: boolean;
    onRetry?: () => void;
    showAction?: boolean;
    actionText?: string;
    onAction?: () => void;
}

interface ToastConfig {
    render: ({ id }: { id: string | number }) => React.ReactElement;
}

interface ToastIds {
    [key: string]: string | undefined;
}

interface GlobalToast {
    error: (title?: string, description?: string, options?: ToastOptions) => void;
    success: (title?: string, description?: string, options?: ToastOptions) => void;
    info: (title?: string, description?: string, options?: ToastOptions) => void;
}

// Hook implementation
export const useGlobalToast = (): GlobalToast => {
    const toast = useToast();
    const [toastIds, setToastIds] = React.useState<ToastIds>({});

    const showToast = (
        variant: ToastVariant,
        title: string,
        description: string,
        options: ToastOptions = {}
    ): void => {
        const toastKey = `${variant}-toast`;

        if (!toast.isActive(String(toastIds[toastKey]))) {
            const newId = Math.random().toString();
            setToastIds(prev => ({ ...prev, [toastKey]: newId }));

            const config = getToastConfig(variant, title, description, newId, toast, options);

            toast.show({
                id: newId,
                placement: options.placement || 'top',
                duration: options.duration || 3000,
                render: config.render,
            });
        }
    };

    return {
        error: (
            title: string = "Error!",
            description: string = "Something went wrong.",
            options: ToastOptions = {}
        ) => showToast('error', title, description, options),

        success: (
            title: string = "Success!",
            description: string = "Operation completed successfully.",
            options: ToastOptions = {}
        ) => showToast('success', title, description, options),

        info: (
            title: string = "Hello!",
            description: string = "This is a customized toast message.",
            options: ToastOptions = {}
        ) => showToast('info', title, description, options),
    };
};

const getToastConfig = (
    variant: ToastVariant,
    title: string,
    description: string,
    id: string,
    toast: any, // Type this based on your toast library
    options: ToastOptions
): ToastConfig => {
    const configs: Record<ToastVariant, ToastConfig> = {
        error: {
            render: ({ id }) => {
                const uniqueToastId = "toast-" + id;
                return (
                    <Toast
                        action="error"
                        variant="outline"
                        nativeID={uniqueToastId}
                        className="p-4 gap-6 border-error-500 w-full shadow-hard-5 max-w-[443px] flex-row justify-between"
                    >
                        <HStack space="md">
                            <Icon name='CircleAlert' className="stroke-error-500 mt-0.5" />
                            <VStack space="xs">
                                <ToastTitle className="font-semibold text-error-500">{title}</ToastTitle>
                                <ToastDescription size="sm">{description}</ToastDescription>
                            </VStack>
                        </HStack>
                        <HStack className="min-[450px]:gap-3 gap-1">
                            {options.showRetry && (
                                <Button variant="link" size="sm" className="px-3.5 self-center" onPress={options.onRetry}>
                                    <ButtonText>Retry</ButtonText>
                                </Button>
                            )}
                            <Pressable onPress={() => toast.close(id)}>
                                <Icon name='X' />
                            </Pressable>
                        </HStack>
                    </Toast>
                );
            }
        },

        success: {
            render: ({ id }) => {
                const uniqueToastId = "toast-" + id;
                return (
                    <Toast
                        action="success"
                        variant="outline"
                        nativeID={uniqueToastId}
                        className="p-4 gap-6 border-success-500 w-full shadow-hard-5 max-w-[443px] flex-row justify-between"
                    >
                        <HStack space="md">
                            <Icon name='CircleCheck' className="stroke-success-500 mt-0.5" />
                            <VStack space="xs">
                                <ToastTitle className="font-semibold text-success-500">{title}</ToastTitle>
                                <ToastDescription size="sm">{description}</ToastDescription>
                            </VStack>
                        </HStack>
                        <HStack className="min-[450px]:gap-3 gap-1">
                            {options.showAction && options.actionText && (
                                <Button variant="link" size="sm" className="px-3.5 self-center" onPress={options.onAction}>
                                    <ButtonText>{options.actionText}</ButtonText>
                                </Button>
                            )}
                            <Pressable onPress={() => toast.close(id)}>
                                <Icon name='X' />
                            </Pressable>
                        </HStack>
                    </Toast>
                );
            }
        },

        info: {
            render: ({ id }) => {
                const uniqueToastId = "toast-" + id;
                return (
                    <Toast
                        nativeID={uniqueToastId}
                        action="muted"
                        variant="solid"
                        className="max-w-[443px]"
                    >
                        <ToastTitle>{title}</ToastTitle>
                        <ToastDescription>{description}</ToastDescription>
                    </Toast>
                );
            }
        }
    };

    return configs[variant];
};
