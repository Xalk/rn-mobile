import React from 'react';
import { View, ViewStyle, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface SafeAreaProps {
    children: React.ReactNode;
    withHorizontalPadding?: boolean;
    containerStyle?: ViewStyle;
}

const SafeArea: React.FC<SafeAreaProps> = ({ children, withHorizontalPadding = true, containerStyle = {} }) => {
    const insets = useSafeAreaInsets();

    return (
        <View
            style={[
                styles.root,
                withHorizontalPadding && styles.paddingHorizontal,
                { paddingTop: insets.top || 20, paddingBottom: insets.bottom || 42 },
                containerStyle,
            ]}>
            {children}
        </View>
    );
};

export default SafeArea;

const styles = StyleSheet.create({
    root: {
        flex: 1,
    },
    paddingHorizontal: {
        paddingHorizontal: 16,
    },
});
