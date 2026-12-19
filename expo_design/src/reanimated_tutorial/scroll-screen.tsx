import { Text, View } from 'react-native';
import Animated, {
    Extrapolation,
    interpolate,
    useAnimatedScrollHandler,
    useAnimatedStyle,
    useSharedValue,
} from 'react-native-reanimated';

export default function ScrollScreen() {
    const scrollY = useSharedValue(0);

    const scrollHandler = useAnimatedScrollHandler({
        onScroll: (event) => {
            scrollY.value = event.contentOffset.y;
        },
    });

    const headerStyle = useAnimatedStyle(() => {
        const opacity = interpolate(scrollY.value, [0, 100], [1, 0], Extrapolation.CLAMP);

        const translateY = interpolate(scrollY.value, [0, 100], [0, -50], Extrapolation.CLAMP);

        return {
            opacity,
            transform: [{ translateY }],
        };
    });

    return (
        <View className='flex-1'>
            <Animated.View className='h-16 bg-white' style={headerStyle}>
                <Text>Header</Text>
            </Animated.View>

            <Animated.ScrollView onScroll={scrollHandler} scrollEventThrottle={16}>
                <Text>ScrollScreen</Text>
            </Animated.ScrollView>
        </View>
    );
}
