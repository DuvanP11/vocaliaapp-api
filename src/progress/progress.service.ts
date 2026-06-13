import { Injectable } from '@nestjs/common';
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

@Injectable()
export class ProgressService {
  constructor(private prisma: PrismaService) {}

  async get(userId: string) {
    const [progress, sessions] = await Promise.all([
      this.prisma.progress.findUnique({ where: { userId } }),
      this.prisma.practiceSession.findMany({
        where: { userId },
        orderBy: { date: 'desc' },
        take: 100,
      }),
    ]);
    return { progress, sessions };
  }

  async sync(userId: string, dto: SyncProgressDto) {
    return this.prisma.progress.upsert({
      where: { userId },
      create: {
        userId,
        ...dto,
        lastPracticeDate: dto.lastPracticeDate ? new Date(dto.lastPracticeDate) : null,
      },
      update: {
        ...dto,
        lastPracticeDate: dto.lastPracticeDate ? new Date(dto.lastPracticeDate) : null,
      },
    });
  }

  async addSession(userId: string, dto: AddSessionDto) {
    return this.prisma.practiceSession.create({
      data: { userId, ...dto },
    });
  }
}
