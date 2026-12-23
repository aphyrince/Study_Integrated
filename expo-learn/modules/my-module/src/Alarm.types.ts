export interface AlarmOptions {
    id: string;
    hour: number;
    minute: number;
    repeatDays: number[];
}

export interface AlarmInfo {
    id: string;
    isScheduled: boolean;
}
