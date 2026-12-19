import { Text } from 'react-native';
import Animated, { LinearTransition } from 'react-native-reanimated';

export default function TodoList() {
    return (
        <Animated.View layout={LinearTransition}>
            <Text>todo-list</Text>
        </Animated.View>
    );
}
