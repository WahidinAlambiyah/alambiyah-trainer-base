import { Injectable } from "@nestjs/common";

@Injectable()
export class UsersService {
  findAll() {
    return { message: "Users list endpoint is ready" };
  }

  findOne(id: string) {
    return { message: `User endpoint is ready`, id };
  }
}
