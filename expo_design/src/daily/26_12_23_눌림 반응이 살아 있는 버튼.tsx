import { Pressable, Text, View } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LivingButton() {
    const pressed = useSharedValue(0);

    const topStyle = useAnimatedStyle(() => ({
        transform: [
            { translateY: pressed.value * 24 },
            { scaleX: 1 + pressed.value * 0.02 },
            { scaleY: 1 - pressed.value * 0.09 },
        ],
    }));

    const bottomStyle = useAnimatedStyle(() => ({
        boxShadow: [
            {
                offsetX: 0,
                offsetY: 8,
                spreadDistance: 8 - pressed.value * 20,
                blurRadius: 20,
                color: 'rgba(0, 0, 0, 0.2)',
            },
        ],
    }));

    return (
        <SafeAreaView className='justify-center items-center h-full p-4'>
            <Pressable
                onPressIn={() => {
                    pressed.value = withTiming(1, { duration: 90 });
                }}
                onPressOut={() => {
                    pressed.value = withSpring(0, { duration: 320, dampingRatio: 0.5 });
                }}
            >
                <View className='w-80 h-24'>
                    <Animated.View
                        className='absolute bottom-0 w-full h-16 rounded-3xl bg-[#a85a12]'
                        style={bottomStyle}
                    />
                    <Animated.View
                        className='h-16 rounded-3xl bg-[#f2a33a] items-center justify-center'
                        style={topStyle}
                    >
                        <Text className='text-center text-[#2b1d16] font-bold text-lg'>
                            가마 자리 예약하기
                        </Text>
                    </Animated.View>
                </View>
            </Pressable>
        </SafeAreaView>
    );
}
