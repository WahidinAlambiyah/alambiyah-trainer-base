import { Injectable } from "@nestjs/common";

@Injectable()
export class ProfilesService {
  findOne(userId: string) {
    return { message: "Profile endpoint is ready", userId };
  }

  update(userId: string, _body: unknown) {
    return { message: "Profile update endpoint is ready", userId };
  }
}
