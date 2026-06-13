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
export declare class UsersService {
    private prisma;
    constructor(prisma: PrismaService);
    findById(id: string): Promise<User | null>;
    findOrCreate(dto: FindOrCreateDto): Promise<User>;
    update(id: string, dto: UpdateUserDto): Promise<User>;
}
export {};
