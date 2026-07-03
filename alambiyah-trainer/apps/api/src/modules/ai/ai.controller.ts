import { Controller, Post, Get, Body } from "@nestjs/common";
import { ApiTags, ApiOperation } from "@nestjs/swagger";
import { AiService } from "./ai.service";

@ApiTags("AI")
@Controller("ai")
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post("chat")
  @ApiOperation({ summary: "Send a chat message to the AI trainer" })
  chat(@Body() _body: unknown) {
    return this.aiService.chat(_body);
  }

  @Get("recommendations")
  @ApiOperation({ summary: "Get AI recommendations" })
  getRecommendations() {
    return this.aiService.getRecommendations();
  }
}
