import { Text } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withTiming,
} from 'react-native-reanimated';

export default function Vibration() {
    const rotation = useSharedValue(0);

    rotation.value = withRepeat(
        withSequence(
            withTiming(-15, { duration: 100 }),
            withTiming(15, { duration: 100 }),
            withTiming(-10, { duration: 100 }),
            withTiming(10, { duration: 100 }),
            withTiming(0, { duration: 100 }),
        ),
        1,
        false,
    );

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ rotateZ: rotation.value + 'deg' }],
    }));

    return (
        <Animated.View style={animatedStyle} className='bg-orange-600 p-4'>
            <Text>Vibration</Text>
        </Animated.View>
    );
}
