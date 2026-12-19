import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, {
    LinearTransition,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from 'react-native-reanimated';
import FadeInView from './fade-view';
import Vibration from './vibration';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function ButtonInteraction() {
    const [active, setActive] = useState(false);
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    return (
        <View>
            <AnimatedPressable
                layout={LinearTransition.duration(1000)}

                className='w-4/5 p-4 rounded-full bg-blue-600'
                style={animatedStyle}
                onPressIn={() => {
                    scale.value = withSpring(0.96);
                }}
                onPressOut={() => {
                    scale.value = withSpring(1);

                    setActive((prev) => !prev);
                }}
            >
                <Text className='text-white'>Click me</Text>
            </AnimatedPressable>
            {active && <FadeInView />}
            <Vibration />
        </View>
    );
}
