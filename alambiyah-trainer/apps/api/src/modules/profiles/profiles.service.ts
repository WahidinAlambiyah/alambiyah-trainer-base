import { Injectable } from '@nestjs/common';

@Injectable()
export class ProfilesService {
  findByUser(_userId: string) {
    return {
      message: 'Profile endpoint is ready',
      userId: _userId,
    };
  }

  update(_userId: string, _data: unknown) {
    return {
      message: 'Profile update endpoint is ready',
      userId: _userId,
    };
  }
}
