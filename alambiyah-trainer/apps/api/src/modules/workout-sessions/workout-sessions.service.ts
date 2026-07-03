import { Injectable } from "@nestjs/common";

@Injectable()
export class WorkoutSessionsService {
  findAll() {
    return { message: "Workout sessions list endpoint is ready" };
  }

  findOne(id: string) {
    return { message: "Workout session endpoint is ready", id };
  }

  create(_body: unknown) {
    return { message: "Workout session creation endpoint is ready" };
  }
}
