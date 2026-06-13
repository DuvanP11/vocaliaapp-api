import { Module } from '@nestjs/common';
import { CoachService } from './coach.service';
import { CoachController } from './coach.controller';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  providers: [CoachService, PrismaService],
  controllers: [CoachController],
})
export class CoachModule {}
