import React, { forwardRef } from 'react';
import { ScrollViewProps, ScrollView as ScrollViewRN, StyleSheet } from 'react-native';

const ScrollView = forwardRef<ScrollViewRN, ScrollViewProps>(
    ({ children, contentContainerStyle, ...rest }, ref) => {
        return (
            <ScrollViewRN
                {...rest}
                ref={ref}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={[styles.rootContainer, contentContainerStyle]}>
                {children}
            </ScrollViewRN>
        );
    }
);

export default ScrollView;

const styles = StyleSheet.create({
    rootContainer: {
        minHeight: '100%',
    },
});
