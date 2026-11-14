// app/(tabs)/_layout.tsx

import { Tabs } from 'expo-router';

export default function TabLayout() {
    return (
        <Tabs>
            <Tabs.Screen name='home' options={{ title: '홈' }} />
            <Tabs.Screen name='history' options={{ title: '기록' }} />
            <Tabs.Screen name='setting' options={{ title: '설정' }} />
        </Tabs>
    );
}
