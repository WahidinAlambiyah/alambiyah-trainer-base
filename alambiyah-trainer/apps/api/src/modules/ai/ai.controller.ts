import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { AiService } from './ai.service';

@ApiTags('AI')
@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('chat')
  @ApiOperation({ summary: 'Send a chat message to the AI trainer' })
  chat(@Body() _body: { message: string }) {
    return this.aiService.chat(_body.message);
  }

  @Post('recommendations')
  @ApiOperation({ summary: 'Generate AI workout recommendations' })
  recommend(@Body() _body: { userId: string; context?: string }) {
    return this.aiService.recommend(_body.userId, _body.context);
  }
}
