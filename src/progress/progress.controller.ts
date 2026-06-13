import { Body, Controller, Get, Post, Put, Req, UseGuards } from '@nestjs/common';
import {
  IsArray, IsInt, IsNumber, IsOptional, IsString, Min, Max,
} from 'class-validator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ProgressService } from './progress.service';

class SyncProgressDto {
  @IsInt()   currentLevel: number;
  @IsArray() completedLessons: string[];
  @IsArray() completedExercises: string[];
             lessonScores: Record<string, number>;
  @IsInt()   totalPracticeMinutes: number;
  @IsInt()   currentStreak: number;
  @IsInt()   longestStreak: number;
  @IsOptional() @IsString() lastPracticeDate: string | null;
  @IsArray() achievements: string[];
  @IsOptional() vocalAssessment: any;
}

class AddSessionDto {
  @IsInt()    @Min(1)         durationMinutes: number;
  @IsInt()    @Min(0)         exercisesCompleted: number;
  @IsNumber() @Min(0) @Max(100) avgPitchAccuracy: number;
  @IsArray()                  notesReached: string[];
  @IsOptional() @IsString()   lessonId?: string;
}

@Controller('progress')
@UseGuards(JwtAuthGuard)
export class ProgressController {
  constructor(private progress: ProgressService) {}

  @Get()
  get(@Req() req: any) {
    return this.progress.get(req.user.id);
  }

  @Put()
  sync(@Req() req: any, @Body() dto: SyncProgressDto) {
    return this.progress.sync(req.user.id, dto);
  }

  @Post('session')
  addSession(@Req() req: any, @Body() dto: AddSessionDto) {
    return this.progress.addSession(req.user.id, dto);
  }
}
