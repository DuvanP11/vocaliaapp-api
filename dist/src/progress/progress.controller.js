"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProgressController = void 0;
const common_1 = require("@nestjs/common");
const class_validator_1 = require("class-validator");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const progress_service_1 = require("./progress.service");
class SyncProgressDto {
    currentLevel;
    completedLessons;
    completedExercises;
    lessonScores;
    totalPracticeMinutes;
    currentStreak;
    longestStreak;
    lastPracticeDate;
    achievements;
    vocalAssessment;
}
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], SyncProgressDto.prototype, "currentLevel", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], SyncProgressDto.prototype, "completedLessons", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], SyncProgressDto.prototype, "completedExercises", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], SyncProgressDto.prototype, "totalPracticeMinutes", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], SyncProgressDto.prototype, "currentStreak", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], SyncProgressDto.prototype, "longestStreak", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], SyncProgressDto.prototype, "lastPracticeDate", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], SyncProgressDto.prototype, "achievements", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], SyncProgressDto.prototype, "vocalAssessment", void 0);
class AddSessionDto {
    durationMinutes;
    exercisesCompleted;
    avgPitchAccuracy;
    notesReached;
    lessonId;
}
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], AddSessionDto.prototype, "durationMinutes", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], AddSessionDto.prototype, "exercisesCompleted", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(100),
    __metadata("design:type", Number)
], AddSessionDto.prototype, "avgPitchAccuracy", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], AddSessionDto.prototype, "notesReached", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AddSessionDto.prototype, "lessonId", void 0);
let ProgressController = class ProgressController {
    progress;
    constructor(progress) {
        this.progress = progress;
    }
    get(req) {
        return this.progress.get(req.user.id);
    }
    sync(req, dto) {
        return this.progress.sync(req.user.id, dto);
    }
    addSession(req, dto) {
        return this.progress.addSession(req.user.id, dto);
    }
};
exports.ProgressController = ProgressController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ProgressController.prototype, "get", null);
__decorate([
    (0, common_1.Put)(),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, SyncProgressDto]),
    __metadata("design:returntype", void 0)
], ProgressController.prototype, "sync", null);
__decorate([
    (0, common_1.Post)('session'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, AddSessionDto]),
    __metadata("design:returntype", void 0)
], ProgressController.prototype, "addSession", null);
exports.ProgressController = ProgressController = __decorate([
    (0, common_1.Controller)('progress'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [progress_service_1.ProgressService])
], ProgressController);
//# sourceMappingURL=progress.controller.js.map