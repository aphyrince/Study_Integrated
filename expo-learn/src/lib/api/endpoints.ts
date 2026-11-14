import { apiFetch } from './client';

export interface Question {
    id: string;
    title: string;
}

export function getQuestions() {
    return apiFetch<Question[]>('/questions');
}
