import { JwtService } from '@nestjs/jwt';
import { User } from '@prisma/client';
export declare class AuthService {
    private jwt;
    constructor(jwt: JwtService);
    login(user: User): {
        access_token: string;
    };
}
