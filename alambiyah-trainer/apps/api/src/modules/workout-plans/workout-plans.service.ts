import { Injectable } from "@nestjs/common";

@Injectable()
export class WorkoutPlansService {
  findAll() {
    return { message: "Workout plans list endpoint is ready" };
  }

  findOne(id: string) {
    return { message: "Workout plan endpoint is ready", id };
  }

  create(_body: unknown) {
    return { message: "Workout plan creation endpoint is ready" };
  }
}
