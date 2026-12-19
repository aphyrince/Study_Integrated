import { Text } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';

export default function AnimatedCard() {
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    return (
        <Animated.View className='rounded-2xl bg-white p-5 shadow-md' style={animatedStyle}>
            <Text>AnimatedCard</Text>
        </Animated.View>
    );
}
