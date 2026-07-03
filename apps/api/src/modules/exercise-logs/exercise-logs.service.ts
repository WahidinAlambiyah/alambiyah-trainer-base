import { Injectable } from '@nestjs/common';

@Injectable()
export class ExerciseLogsService {
  findBySession(_sessionId: string) {
    return {
      message: 'Workout exercises for session endpoint is ready',
      data: [],
    };
  }

  findOne(_id: string) {
    return {
      message: 'Workout exercise detail endpoint is ready',
      id: _id,
      sets: [],
    };
  }

  create(_data: unknown) {
    return {
      message: 'Workout exercise creation endpoint is ready',
    };
  }

  addSet(_exerciseId: string, _data: unknown) {
    return {
      message: 'Workout set logging endpoint is ready',
    };
  }
}
