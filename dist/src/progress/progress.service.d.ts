import { PrismaService } from '../prisma/prisma.service';
interface SyncProgressDto {
    currentLevel: number;
    completedLessons: string[];
    completedExercises: string[];
    lessonScores: Record<string, number>;
    totalPracticeMinutes: number;
    currentStreak: number;
    longestStreak: number;
    lastPracticeDate: string | null;
    achievements: string[];
    vocalAssessment: any | null;
}
interface AddSessionDto {
    durationMinutes: number;
    exercisesCompleted: number;
    avgPitchAccuracy: number;
    notesReached: string[];
    lessonId?: string;
}
export declare class ProgressService {
    private prisma;
    constructor(prisma: PrismaService);
    get(userId: string): Promise<{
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
    sync(userId: string, dto: SyncProgressDto): Promise<{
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
    addSession(userId: string, dto: AddSessionDto): Promise<{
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
