import { Injectable } from '@nestjs/common';

@Injectable()
export class WorkoutSessionsService {
  findAll(_userId?: string) {
    return {
      message: 'Workout sessions list endpoint is ready',
      data: [],
    };
  }

  findOne(_id: string) {
    return {
      message: 'Workout session detail endpoint is ready',
      id: _id,
    };
  }

  create(_data: unknown) {
    return {
      message: 'Workout session creation endpoint is ready',
    };
  }
}
