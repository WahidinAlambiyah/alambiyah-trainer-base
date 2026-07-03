import { Injectable } from "@nestjs/common";

@Injectable()
export class ExercisesService {
  findAll() {
    return { message: "Exercises list endpoint is ready" };
  }

  findOne(id: string) {
    return { message: "Exercise endpoint is ready", id };
  }

  create(_body: unknown) {
    return { message: "Exercise creation endpoint is ready" };
  }
}
