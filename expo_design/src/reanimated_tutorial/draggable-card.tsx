import { Text } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

export default function DraggableCard() {
    const x = useSharedValue(0);
    const y = useSharedValue(0);

    const pan = usePanGesture({
        onUpdate: (e) => {
            x.value = e.translationX;
            y.value = e.translationY;
        },
        onFinalize: () => {
            x.value = withSpring(0);
            y.value = withSpring(0);
        },
    });

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ translateX: x.value }, { translateY: y.value }],
    }));

    return (
        <GestureDetector gesture={pan}>
            <Animated.View className={'h-48 w-64 rounded-2xl bg-indigo-500'} style={animatedStyle}>
                <Text>DraggableCard</Text>
            </Animated.View>
        </GestureDetector>
    );
}
