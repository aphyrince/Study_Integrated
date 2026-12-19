import cn from '@/lib/utils/cn';
import { useCallback, useState } from 'react';
import { LayoutChangeEvent, Text, TouchableOpacity, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

const tapMenuList = ['일간', '주간', '월간'];
const INDICATOR_INSET = 4;
const SPRING_CONFIG = {
    stiffness: 320,
    damping: 28,
    mass: 0.8,
} as const;

export default function SlidingIndicator() {
    const [selected, setSelected] = useState(0);

    const slideIdx = useSharedValue(0);
    const itemWidth = useSharedValue(0);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ translateX: slideIdx.value * itemWidth.value }],
        width: Math.max(0, itemWidth.value - INDICATOR_INSET * 2),
    }));

    const handleLayout = useCallback((e: LayoutChangeEvent) => {
        itemWidth.value = e.nativeEvent.layout.width / tapMenuList.length;
    }, []);

    const handlePressTab = useCallback((idx: number) => {
        setSelected(idx);
        slideIdx.value = withSpring(idx, SPRING_CONFIG);
    }, []);

    return (
        <SafeAreaView className='items-center justify-center gap-4 h-full p-4 bg-gray-200'>
            <View className='w-full gap-4 p-4 rounded-3xl bg-gray-50 '>
                {/* Header */}
                <View className='w-full gap-2'>
                    <Text className='opacity-50 uppercase'>Study Summary</Text>
                    <Text className='text-3xl font-bold'>학습 기록</Text>
                </View>
                {/* Indicator */}
                <View
                    className='flex-row items-center w-full h-12 bg-gray-200 rounded-xl'
                    onLayout={handleLayout}
                >
                    {tapMenuList.map((item, idx) => (
                        <TouchableOpacity
                            key={item}
                            accessibilityRole='tab'
                            accessibilityState={{ selected: selected === idx }}
                            className={cn('flex-1 justify-center z-50 h-full')}
                            onPress={() => {
                                handlePressTab(idx);
                            }}
                        >
                            <Text
                                className={cn(
                                    'text-center color-black font-medium',
                                    selected !== idx && 'opacity-50',
                                )}
                            >
                                {item}
                            </Text>
                        </TouchableOpacity>
                    ))}
                    <Animated.View
                        className='absolute top-1 bottom-1 left-1 z-10 rounded-lg bg-white shadow-md shadow-black/30'
                        style={animatedStyle}
                        pointerEvents='none'
                    />
                </View>
            </View>
        </SafeAreaView>
    );
}
