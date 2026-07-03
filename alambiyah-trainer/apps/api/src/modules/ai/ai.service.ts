import { Injectable } from "@nestjs/common";

@Injectable()
export class AiService {
  chat(_body: unknown) {
    return { message: "AI chat endpoint is ready" };
  }

  getRecommendations() {
    return { message: "AI recommendations endpoint is ready" };
  }
}
