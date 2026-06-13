import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CoachService {
  constructor(private prisma: PrismaService) {}

  async getLatest(userId: string) {
    return this.prisma.coachPlan.findFirst({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async save(userId: string, plan: any, analysis: any) {
    return this.prisma.coachPlan.create({
      data: { userId, plan, analysis },
    });
  }
}
