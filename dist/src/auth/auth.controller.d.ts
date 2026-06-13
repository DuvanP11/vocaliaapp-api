import { ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service';
export declare class AuthController {
    private auth;
    private config;
    constructor(auth: AuthService, config: ConfigService);
    googleLogin(): void;
    googleCallback(req: any, res: any): void;
    me(req: any): any;
}
