import { useNavigation } from '@react-navigation/native';
import React, { FC, ReactNode } from 'react';
import { Text, TouchableOpacity, useColorScheme, View, ViewProps } from 'react-native';

// import { BackArrow, MainLogoDark, MainLogoLight } from '~/assets/svgs';

interface HeaderProps extends ViewProps {
    title?: string;
    logo?: boolean;
    defaultBack?: boolean;
    customTitle?: ReactNode;
    customRight?: ReactNode;
};

const Header: FC<HeaderProps> = ({
                                     title,
                                     logo = false,
                                     defaultBack = false,
                                     customTitle,
                                     customRight,
                                     ...rest
                                 }) => {
    const { goBack } = useNavigation();
    const isDarkMode = useColorScheme() === 'dark';

    return (
        <View
            className="relative z-10 mt-4 flex-row items-center justify-center bg-transparent px-12 py-2 border-b border-b-solid border-b-[#bbbbbb]"
            {...rest}>
            {defaultBack && (
                <TouchableOpacity
                    className="absolute left-6 z-10 h-9 w-9 items-start justify-center opacity-40"
                    onPress={goBack}>
                    {/*<BackArrow />*/}
                </TouchableOpacity>
            )}

            {customTitle
                ? customTitle
                : title && (
                <Text className="font-outfit-semi-bold text-xl text-main-black dark:text-white">
                    {title}
                </Text>
            )}

            {customRight && <View className="absolute right-6">{customRight}</View>}

            {logo && !customRight && (
                <View className="absolute right-6">
                    {/*{isDarkMode ? <MainLogoDark /> : <MainLogoLight />}*/}
                </View>
            )}
        </View>
    );
};

export default Header;
