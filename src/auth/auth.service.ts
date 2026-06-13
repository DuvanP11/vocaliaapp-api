import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { User } from '@prisma/client';
import type { JwtPayload } from './strategies/jwt.strategy';

@Injectable()
export class AuthService {
  constructor(private jwt: JwtService) {}

  login(user: User): { access_token: string } {
    const payload: JwtPayload = { sub: user.id, email: user.email };
    return { access_token: this.jwt.sign(payload) };
  }
}
