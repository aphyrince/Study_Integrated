import { Pressable, Text } from 'react-native';
import Animated, {
    interpolateColor,
    useAnimatedReaction,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withTiming,
} from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface ButtonProps {
    title: string;
    onPress: () => void;
}

export default function AnimatedButton({ title, onPress }: ButtonProps) {
    const progress = useSharedValue(0);

    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
        backgroundColor: interpolateColor(progress.value, [0, 1], ['#e0e7ff', '#4f46e5']),
        transform: [{ scale: scale.value }],
    }));

    useAnimatedReaction(
        () => progress.value,
        (curr, prev) => {
            if (curr === 1 && prev !== 1) {
                // 애니메이션 완료 상태에 반응.
            }
        },
    );

    return (
        <AnimatedPressable
            className='items-center justify-center rounded-xl bg-blue-600 px-6 py-4 '
            style={animatedStyle}
            onPressIn={() => {
                scale.value = withSpring(0.96);
                progress.value = withTiming(1, { duration: 1000 });
            }}
            onPressOut={() => {
                scale.value = withSpring(1);
                progress.value = withSpring(0);
            }}
        >
            <Text className='font-semibold text-white'>{title}</Text>
        </AnimatedPressable>
    );
}
