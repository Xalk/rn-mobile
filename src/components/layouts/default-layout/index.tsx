import React, {FC} from 'react';
import {ActivityIndicator, StyleProp, View, ViewStyle} from 'react-native';
import {useSafeAreaInsets} from "react-native-safe-area-context";
import Header from './components/header';
import ScrollView from './components/scroll-view';

interface DefaultLayoutProps {
    children: React.ReactNode;
    withHorizontalPadding?: boolean;
    withInsets?: boolean;
    withBottomTabBar?: boolean;
    isLoading?: boolean;
    style?: StyleProp<ViewStyle>;
    className?: string;
}

const DefaultLayout: FC<DefaultLayoutProps> & { Header: typeof Header; ScrollView: typeof ScrollView } = ({
                                                                                                              children,
                                                                                                              withHorizontalPadding = true,
                                                                                                              isLoading = false,
                                                                                                              withInsets = true,
                                                                                                              withBottomTabBar,
                                                                                                              style,
                                                                                                              className,
                                                                                                          }) => {
    const insets = useSafeAreaInsets();

    const containerClassNames = [
        'flex-1 bg-white dark:bg-main-black relative px-7',
        withHorizontalPadding ? '' : '',
        isLoading ? 'items-center justify-center' : '',
    ]
        .filter(Boolean)
        .join(' ');

    const insetStyles = {
        paddingTop: withInsets ? insets.top || 20 : 0,
        paddingBottom: withInsets && !withBottomTabBar ? insets.bottom || 20 : 0,
    };

    return (
        <View className={`${containerClassNames} ${className || ''}`} style={[insetStyles, style]}>
            {isLoading ? <ActivityIndicator/> : children}
        </View>
    );
};

DefaultLayout.Header = Header;
DefaultLayout.ScrollView = ScrollView;

export default DefaultLayout;
