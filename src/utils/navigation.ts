import type { StudyMode } from '../types';

export const topicHref = (id: string, mode?: StudyMode) => `#/topic/${id}${mode ? '/' + mode : ''}`;
