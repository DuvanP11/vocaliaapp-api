import { CoachService } from './coach.service';
export declare class CoachController {
    private coach;
    constructor(coach: CoachService);
    getLatest(req: any): Promise<{
        id: string;
        createdAt: Date;
        userId: string;
        plan: import("@prisma/client/runtime/library").JsonValue;
        analysis: import("@prisma/client/runtime/library").JsonValue;
    } | null>;
    save(req: any, body: {
        plan: any;
        analysis: any;
    }): Promise<{
        id: string;
        createdAt: Date;
        userId: string;
        plan: import("@prisma/client/runtime/library").JsonValue;
        analysis: import("@prisma/client/runtime/library").JsonValue;
    }>;
}
