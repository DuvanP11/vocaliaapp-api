import { Body, Controller, Get, Patch, Req, UseGuards } from '@nestjs/common';
import { IsArray, IsInt, IsOptional, IsString, Min } from 'class-validator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { UsersService } from './users.service';

class UpdateUserDto {
  @IsOptional() @IsString()  name?: string;
  @IsOptional() @IsArray()   goals?: string[];
  @IsOptional() @IsString()  experience?: string;
  @IsOptional() @IsInt() @Min(1) dailyGoalMinutes?: number;
}

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private users: UsersService) {}

  @Get('me')
  me(@Req() req: any) {
    const { googleId, ...safe } = req.user;
    return safe;
  }

  @Patch('me')
  async update(@Req() req: any, @Body() dto: UpdateUserDto) {
    const { googleId, ...safe } = await this.users.update(req.user.id, dto);
    return safe;
  }
}
