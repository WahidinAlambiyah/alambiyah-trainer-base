import { Injectable } from "@nestjs/common";

@Injectable()
export class ExerciseLogsService {
  findAll() {
    return { message: "Exercise logs list endpoint is ready" };
  }

  findOne(id: string) {
    return { message: "Exercise log endpoint is ready", id };
  }

  create(_body: unknown) {
    return { message: "Exercise log creation endpoint is ready" };
  }
}
