import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CoachService } from './coach.service';

@Controller('coach')
@UseGuards(JwtAuthGuard)
export class CoachController {
  constructor(private coach: CoachService) {}

  @Get('latest')
  getLatest(@Req() req: any) {
    return this.coach.getLatest(req.user.id);
  }

  @Post()
  save(@Req() req: any, @Body() body: { plan: any; analysis: any }) {
    return this.coach.save(req.user.id, body.plan, body.analysis);
  }
}
