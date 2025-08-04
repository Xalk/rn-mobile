import React from "react";
import {Animated, Pressable, View} from "react-native";
import Icon from "@/components/ui/icon";
import {icons} from "lucide-react-native";
import {Text} from "@/components/ui/text";
import {TabItem} from "./index";

export const TabButton: React.FC<{
    item: TabItem;
    isFocused: boolean;
    onPress: () => void;
}> = ({ item, isFocused, onPress }) => {
    const scaleValue = React.useRef(new Animated.Value(1)).current;

    const handlePressIn = () => {
        Animated.spring(scaleValue, {
            toValue: 0.9,
            useNativeDriver: true,
        }).start();
    };

    const handlePressOut = () => {
        Animated.spring(scaleValue, {
            toValue: 1,
            useNativeDriver: true,
        }).start();
    };

    return (
        <Pressable
            onPress={onPress}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            className="flex-1 items-center justify-center py-2"
        >
            <Animated.View
                style={{ transform: [{ scale: scaleValue }] }}
                className="items-center relative"
            >

                {/* Icon with badge */}
                <View className="relative">
                    <Icon
                        name={item.iconName}
                        size={isFocused ? 26 : 24}
                        color={isFocused ? '#47AA52' : '#6B7280'}
                    />

                    {/* Badge */}
                    {item.showBadge && item.badge && item.badge > 0 && (
                        <View className="absolute -top-1 -right-1 bg-red-500 rounded-full min-w-[16px] h-4 items-center justify-center">
                            <Text className="text-white text-xs font-bold">
                                {String(item.badge > 99 ? '99+' : item.badge)}
                            </Text>
                        </View>
                    )}
                </View>

                {/* Label */}
                <Text
                    className={`text-xs mt-1 ${
                        isFocused
                            ? 'text-green-600 font-semibold'
                            : 'text-gray-500 font-medium'
                    }`}
                >
                    {item.label}
                </Text>
            </Animated.View>
        </Pressable>
    );
};
