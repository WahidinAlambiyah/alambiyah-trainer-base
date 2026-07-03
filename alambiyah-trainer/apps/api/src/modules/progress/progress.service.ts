import { Injectable } from "@nestjs/common";

@Injectable()
export class ProgressService {
  getSummary() {
    return { message: "Progress summary endpoint is ready" };
  }

  getUserProgress(userId: string) {
    return { message: "User progress endpoint is ready", userId };
  }
}
