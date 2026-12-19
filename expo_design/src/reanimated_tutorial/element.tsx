import { Text } from 'react-native';
import Animated, { useDerivedValue, useSharedValue } from 'react-native-reanimated';

export default function Element() {
    const progress = useSharedValue(0);

    const opacity = useDerivedValue(() => {
        return progress.value;
    });

    const scale = useDerivedValue(() => {
        return 0.8 + progress.value * 0.2;
    });
    return (
        <Animated.View>
            <Text>Helello</Text>
        </Animated.View>
    );
}
