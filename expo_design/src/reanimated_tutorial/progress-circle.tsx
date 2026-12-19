import Animated, {
    useAnimatedProps,
    useSharedValue,
    withRepeat,
    withTiming,
} from 'react-native-reanimated';

import { Circle, Svg } from 'react-native-svg';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export default function ProgressCircle() {
    const progress = useSharedValue(0);

    const animatedProps = useAnimatedProps(() => ({
        strokeDashoffset: 360 * (1 - progress.value),
    }));

    progress.value = withRepeat(withTiming(1, { duration: 300 }), 10, false);

    return (
        <Svg>
            <AnimatedCircle
                cx={100}
                cy={200}
                r={50}
                stroke={'#6366f1'}
                strokeWidth={8}
                strokeDasharray={314}
                animatedProps={animatedProps}
            />
        </Svg>
    );
}
