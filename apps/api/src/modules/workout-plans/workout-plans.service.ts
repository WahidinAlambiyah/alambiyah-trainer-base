import { Injectable } from '@nestjs/common';

@Injectable()
export class WorkoutPlansService {
  findAll() {
    return {
      message: 'Workout plans list endpoint is ready',
      data: [],
    };
  }

  findOne(_id: string) {
    return {
      message: 'Workout plan detail endpoint is ready',
      id: _id,
    };
  }

  create(_data: unknown) {
    return {
      message: 'Workout plan creation endpoint is ready',
    };
  }
}
