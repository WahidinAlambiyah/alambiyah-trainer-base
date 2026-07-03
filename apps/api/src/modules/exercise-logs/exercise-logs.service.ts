import { Injectable } from '@nestjs/common';

@Injectable()
export class ExerciseLogsService {
  findAll() {
    return {
      message: 'Exercise logs list endpoint is ready',
      data: [],
    };
  }

  findOne(_id: string) {
    return {
      message: 'Exercise log detail endpoint is ready',
      id: _id,
    };
  }

  create(_data: unknown) {
    return {
      message: 'Exercise log creation endpoint is ready',
    };
  }
}
