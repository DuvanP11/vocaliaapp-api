import { ProgressService } from './progress.service';
declare class SyncProgressDto {
    currentLevel: number;
    completedLessons: string[];
    completedExercises: string[];
    lessonScores: Record<string, number>;
    totalPracticeMinutes: number;
    currentStreak: number;
    longestStreak: number;
    lastPracticeDate: string | null;
    achievements: string[];
    vocalAssessment: any;
}
declare class AddSessionDto {
    durationMinutes: number;
    exercisesCompleted: number;
    avgPitchAccuracy: number;
    notesReached: string[];
    lessonId?: string;
}
export declare class ProgressController {
    private progress;
    constructor(progress: ProgressService);
    get(req: any): Promise<{
        progress: {
            id: string;
            updatedAt: Date;
            currentLevel: number;
            completedLessons: string[];
            completedExercises: string[];
            lessonScores: import("@prisma/client/runtime/library").JsonValue;
            totalPracticeMinutes: number;
            currentStreak: number;
            longestStreak: number;
            lastPracticeDate: Date | null;
            achievements: string[];
            vocalAssessment: import("@prisma/client/runtime/library").JsonValue | null;
            userId: string;
        } | null;
        sessions: {
            id: string;
            createdAt: Date;
            userId: string;
            date: Date;
            durationMinutes: number;
            exercisesCompleted: number;
            avgPitchAccuracy: number;
            notesReached: string[];
            lessonId: string | null;
        }[];
    }>;
    sync(req: any, dto: SyncProgressDto): Promise<{
        id: string;
        updatedAt: Date;
        currentLevel: number;
        completedLessons: string[];
        completedExercises: string[];
        lessonScores: import("@prisma/client/runtime/library").JsonValue;
        totalPracticeMinutes: number;
        currentStreak: number;
        longestStreak: number;
        lastPracticeDate: Date | null;
        achievements: string[];
        vocalAssessment: import("@prisma/client/runtime/library").JsonValue | null;
        userId: string;
    }>;
    addSession(req: any, dto: AddSessionDto): Promise<{
        id: string;
        createdAt: Date;
        userId: string;
        date: Date;
        durationMinutes: number;
        exercisesCompleted: number;
        avgPitchAccuracy: number;
        notesReached: string[];
        lessonId: string | null;
    }>;
}
export {};
