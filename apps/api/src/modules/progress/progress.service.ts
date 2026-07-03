import { Injectable } from '@nestjs/common';

@Injectable()
export class ProgressService {
  summary(_userId?: string) {
    return {
      message: 'Progress summary endpoint is ready',
      data: {
        totalWorkouts: 0,
        currentStreak: 0,
        weeklyProgress: [],
      },
    };
  }

  history(_userId?: string, _days?: number) {
    return {
      message: 'Progress history endpoint is ready',
      data: [],
    };
  }
}
