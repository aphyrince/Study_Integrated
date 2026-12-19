import DraggableCard from '@/reanimated_tutorial/draggable-card';
import { StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Index() {
    return (
        <View style={styles.container}>
            <SafeAreaView>
                <GestureHandlerRootView>
                    <DraggableCard />
                </GestureHandlerRootView>
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
