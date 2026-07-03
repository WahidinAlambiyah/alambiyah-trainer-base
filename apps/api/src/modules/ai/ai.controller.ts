import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { AiService } from './ai.service';

@ApiTags('AI')
@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('chat')
  @ApiOperation({ summary: 'Send a chat message to the AI trainer' })
  async chat(@Body() body: { message: string; userId?: string }) {
    return this.aiService.chat(body.message, body.userId);
  }

  @Post('recommendations')
  @ApiOperation({ summary: 'Generate AI workout recommendations' })
  async recommend(@Body() body: { userId: string; context?: string }) {
    return this.aiService.recommend(body.userId, body.context);
  }
}
