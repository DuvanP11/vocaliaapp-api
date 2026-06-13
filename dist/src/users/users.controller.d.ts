import { UsersService } from './users.service';
declare class UpdateUserDto {
    name?: string;
    goals?: string[];
    experience?: string;
    dailyGoalMinutes?: number;
}
export declare class UsersController {
    private users;
    constructor(users: UsersService);
    me(req: any): any;
    update(req: any, dto: UpdateUserDto): Promise<{
        name: string;
        id: string;
        email: string;
        avatarUrl: string | null;
        goals: string[];
        experience: string;
        dailyGoalMinutes: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
export {};
