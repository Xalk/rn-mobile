import React, {FC} from 'react';
import {Switch} from "@/components/ui/switch";
import {useColorScheme} from "nativewind";
import {Card} from "@/components/ui/card";
import {Text} from "@/components/ui/text";
import {HStack} from "@/components/ui/hstack";

interface ThemeSwitchProps {
    label?: string;
    className?: string;
}

const ThemeSwitch: FC<ThemeSwitchProps> = ({
                                               label = 'Dark Mode',
                                               className = ''
                                           }) => {
    const { colorScheme, toggleColorScheme } = useColorScheme();

    const isDarkMode = colorScheme === 'dark';

    const handleToggle = () => {
        toggleColorScheme();
    };

    return (
        <Card className='border border-outline-100 bg-background-50'>
            <HStack className="items-center justify-between" space="md">
                <Text>
                    {label}
                </Text>
                <Switch
                    value={isDarkMode}
                    onValueChange={handleToggle}
                />
            </HStack>
        </Card>
    );
};

export default ThemeSwitch;
