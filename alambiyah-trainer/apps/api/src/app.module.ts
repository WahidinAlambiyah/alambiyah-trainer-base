import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";

import { HealthModule } from "./modules/health/health.module";
import { AuthModule } from "./modules/auth/auth.module";
import { UsersModule } from "./modules/users/users.module";
import { ProfilesModule } from "./modules/profiles/profiles.module";
import { ExercisesModule } from "./modules/exercises/exercises.module";
import { WorkoutPlansModule } from "./modules/workout-plans/workout-plans.module";
import { WorkoutSessionsModule } from "./modules/workout-sessions/workout-sessions.module";
import { ExerciseLogsModule } from "./modules/exercise-logs/exercise-logs.module";
import { AiModule } from "./modules/ai/ai.module";
import { ProgressModule } from "./modules/progress/progress.module";
import { RedisModule } from "./modules/redis/redis.module";

@Module({
  imports: [
    // ─── Environment Config ─────────────────────────────────────────────
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ".env",
    }),

    // ─── Feature Modules ────────────────────────────────────────────────
    HealthModule,
    AuthModule,
    UsersModule,
    ProfilesModule,
    ExercisesModule,
    WorkoutPlansModule,
    WorkoutSessionsModule,
    ExerciseLogsModule,
    AiModule,
    ProgressModule,
    RedisModule,
  ],
})
export class AppModule {}
