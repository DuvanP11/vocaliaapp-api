import { PrismaService } from '../prisma/prisma.service';
export declare class CoachService {
    private prisma;
    constructor(prisma: PrismaService);
    getLatest(userId: string): Promise<{
        id: string;
        createdAt: Date;
        userId: string;
        plan: import("@prisma/client/runtime/library").JsonValue;
        analysis: import("@prisma/client/runtime/library").JsonValue;
    } | null>;
    save(userId: string, plan: any, analysis: any): Promise<{
        id: string;
        createdAt: Date;
        userId: string;
        plan: import("@prisma/client/runtime/library").JsonValue;
        analysis: import("@prisma/client/runtime/library").JsonValue;
    }>;
}
