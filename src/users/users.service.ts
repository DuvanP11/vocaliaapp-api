import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { User } from '@prisma/client';

interface FindOrCreateDto {
  googleId: string;
  email: string;
  name: string;
  avatarUrl?: string;
}

interface UpdateUserDto {
  name?: string;
  goals?: string[];
  experience?: string;
  dailyGoalMinutes?: number;
}

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findById(id: string): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { id } });
  }

  async findOrCreate(dto: FindOrCreateDto): Promise<User> {
    const existing = await this.prisma.user.findUnique({
      where: { googleId: dto.googleId },
    });
    if (existing) {
      return this.prisma.user.update({
        where: { id: existing.id },
        data: { avatarUrl: dto.avatarUrl, name: dto.name },
      });
    }
    return this.prisma.user.create({
      data: {
        googleId:  dto.googleId,
        email:     dto.email,
        name:      dto.name,
        avatarUrl: dto.avatarUrl,
        // Crear progreso inicial
        progress: {
          create: {
            currentLevel: 1,
            completedLessons: [],
            completedExercises: [],
            achievements: [],
          },
        },
      },
    });
  }

  async update(id: string, dto: UpdateUserDto): Promise<User> {
    return this.prisma.user.update({ where: { id }, data: dto });
  }
}
