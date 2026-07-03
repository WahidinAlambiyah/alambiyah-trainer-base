import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  findAll() {
    return {
      message: 'Users list endpoint is ready',
      data: [],
    };
  }

  findOne(_id: string) {
    return {
      message: 'User detail endpoint is ready',
      id: _id,
    };
  }
}
