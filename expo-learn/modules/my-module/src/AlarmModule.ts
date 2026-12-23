import { requireNativeModule } from 'expo';
import { AlarmInfo, AlarmOptions } from './Alarm.types';

interface NativeAlarmModule {
    scheduleAlarm(options: AlarmOptions): Promise<void>;

    cancelAlarm(id: string): Promise<void>;

    getAlarms(): Promise<AlarmInfo[]>;
}

export default requireNativeModule<NativeAlarmModule>('AlarmModule');
