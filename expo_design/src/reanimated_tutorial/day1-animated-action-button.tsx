import { Check, Loader } from 'lucide-react-native';
import { useEffect } from 'react';
import { Pressable, Text } from 'react-native';
import Animated, {
    cancelAnimation,
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withSpring,
    withTiming,
} from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface Props {
    title: string;
    onPress?: () => Promise<void>;
    state?: 'default' | 'disable' | 'loading' | 'success' | 'error';
}

export default function AnimatedButton({
    title,
    onPress = async () => {},
    state = 'default',
}: Props) {
    const scale = useSharedValue(1);
    const color = useSharedValue('#2563eb');
    const rotate = useSharedValue(0);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
        backgroundColor: color.value,
    }));

    const spinnerStyle = useAnimatedStyle(() => ({
        transform: [{ rotateZ: rotate.value + 'deg' }],
    }));

    useEffect(() => {
        if (state === 'default') {
            color.value = withTiming('#2563eb', { duration: 200 });
        }
        if (state === 'loading') {
            color.value = withTiming('#2052be', { duration: 300 });
            rotate.value = withRepeat(
                withTiming(360, { duration: 1500, easing: Easing.linear }),
                -1,
            );
        } else {
            cancelAnimation(rotate);
        }
        if (state === 'success') {
            color.value = withTiming('#33aa5c', { duration: 200 });
            scale.value = withSequence(withTiming(1.1), withTiming(0.96), withTiming(1));
        }
        if (state === 'error') {
            color.value = withTiming('#c23535', { duration: 200 });
        }
        if (state === 'disable') {
            color.value = withTiming('#687b91', { duration: 200 });
        }
    }, [state]);

    return (
        <AnimatedPressable
            className='flex-row justify-center items-center gap-2 w-full h-12 rounded-2xl bg-blue-600'
            style={animatedStyle}
            onPressIn={() => {
                scale.value = withSpring(0.9);
            }}
            onPressOut={() => {
                scale.value = withSpring(1);
            }}
            onPress={() => {
                if (state !== 'default') return;
                onPress();
            }}
            disabled={state === 'disable'}
        >
            {state === 'loading' && (
                <Animated.View style={spinnerStyle}>
                    <Loader color={'#fff'} />
                </Animated.View>
            )}
            {state === 'success' && <Check color={'#fff'} />}
            <Text className='text-white text-base font-semibold text-center'>
                {state === 'default' && title}
                {state === 'loading' && '처리 중...'}
                {state === 'success' && '완료되었습니다'}
                {state === 'error' && '에러'}
                {state === 'disable' && '비활성화'}
            </Text>
        </AnimatedPressable>
    );
}
