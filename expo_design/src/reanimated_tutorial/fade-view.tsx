import { useEffect } from 'react';
import { Text } from 'react-native';
import Animated, {
    FadeIn,
    FadeOut,
    LinearTransition,
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withTiming,
} from 'react-native-reanimated';

export default function FadeInView() {
    const opacity = useSharedValue(0);
    const translateY = useSharedValue(12);

    useEffect(() => {
        opacity.value = withDelay(
            150,
            withTiming(1, {
                duration: 300,
            }),
        );

        translateY.value = withTiming(0, {
            duration: 300,
        });
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: opacity.value,
        transform: [{ translateY: translateY.value }],
    }));

    return (
        <Animated.View
            entering={FadeIn.duration(300)}
            exiting={FadeOut.duration(300)}
            layout={LinearTransition}
        >
            <Text>FadeInView</Text>
        </Animated.View>
    );
}
